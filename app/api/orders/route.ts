import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import connectToDatabase from '@/lib/Mongodb';
import Order from '@/models/Order';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

// POST - Create new order
export async function POST(request: NextRequest) {
  try {
    console.log('Creating order...');
    await connectToDatabase();
    
    const session = await getServerSession(authOptions);
    const body = await request.json();
    
    console.log('Request body:', JSON.stringify(body, null, 2));
    console.log('Session user ID:', session?.user?.id);
    console.log('Session user ID type:', typeof session?.user?.id);

    // Simple validation - just check if required fields exist
    if (!body.customerInfo || !body.items || !body.shippingAddress || !body.orderSummary) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { message: 'Order must contain at least one item' },
        { status: 400 }
      );
    }

    // Create order data - keep it simple
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
    
    const orderData = {
      orderNumber, // Explicitly set the order number
      userId: session?.user?.id || null,
      customerInfo: {
        name: body.customerInfo.name,
        email: body.customerInfo.email,
        mobile: body.customerInfo.mobile
      },
      items: body.items.map((item: any) => ({
        productId: item.productId,
        name: item.name,
        price: Number(item.price),
        quantity: Number(item.quantity),
        unit: item.unit,
        subtotal: Number(item.price) * Number(item.quantity)
      })),
      shippingAddress: {
        fullName: body.shippingAddress.fullName,
        mobile: body.shippingAddress.mobile,
        email: body.shippingAddress.email,
        address: body.shippingAddress.address,
        pincode: body.shippingAddress.pincode,
        landmark: body.shippingAddress.landmark || ''
      },
      orderSummary: {
        subtotal: Number(body.orderSummary.subtotal),
        deliveryFee: Number(body.orderSummary.deliveryFee) || 0,
        discount: Number(body.orderSummary.discount) || 0,
        total: Number(body.orderSummary.total)
      },
      paymentMethod: body.paymentMethod || 'cod',
      notes: body.notes || ''
    };

    console.log('Creating order with data:', JSON.stringify(orderData, null, 2));

    // Create the order
    const order = new Order(orderData);
    await order.save();

    console.log('Order created successfully:', order.orderNumber);

    return NextResponse.json({
      message: 'Order placed successfully',
      orderNumber: order.orderNumber,
      orderId: order._id
    }, { status: 201 });

  } catch (error) {
    console.error('Create order error:', error);
    console.error('Full error object:', JSON.stringify(error, null, 2));
    
    // Handle mongoose validation errors specifically
    if ((error as any).name === 'ValidationError') {
      const validationErrors = Object.values((error as any).errors).map((err: any) => ({
        field: err.path,
        message: err.message,
        value: err.value
      }));
      console.error('Validation errors:', validationErrors);
      
      return NextResponse.json(
        { 
          message: 'Validation failed', 
          errors: validationErrors
        },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { 
        message: 'Failed to create order', 
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

// GET - Fetch orders
export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();
    
    const session = await getServerSession(authOptions);
    const { searchParams } = new URL(request.url);
    
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = (page - 1) * limit;

    let query: any = {};
    
    // If user is logged in, show their orders
    if (session?.user?.id) {
      query.userId = session.user.id;
    }

    const orders = await Order.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const totalCount = await Order.countDocuments(query);
    const totalPages = Math.ceil(totalCount / limit);

    return NextResponse.json({
      orders,
      pagination: {
        currentPage: page,
        totalPages,
        totalCount,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
        limit
      }
    });

  } catch (error) {
    console.error('Fetch orders error:', error);
    return NextResponse.json(
      { message: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}