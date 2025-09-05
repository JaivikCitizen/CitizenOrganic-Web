
// File: /app/api/admin/users/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/Mongodb';
import Users from '@/models/User';
import Order from '@/models/Order';

// GET - Fetch single user with orders
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectToDatabase();
    
    const { id } = params;

    // Find user
    const user = await Users.findById(id).select('-password').lean();
    if (!user) {
      return NextResponse.json(
        { message: 'User not found' },
        { status: 404 }
      );
    }

    // Find user's orders
    const orders = await Order.find({ 
      'customerInfo.email': user.email 
    }).sort({ createdAt: -1 }).lean();

    return NextResponse.json({ 
      user: {
        ...user,
        orders
      }
    });

  } catch (error) {
    console.error('Fetch user error:', error);
    return NextResponse.json(
      { message: 'Failed to fetch user' },
      { status: 500 }
    );
  }
}

// DELETE - Delete user
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectToDatabase();
    
    const { id } = params;

    const user = await Users.findByIdAndDelete(id);
    if (!user) {
      return NextResponse.json(
        { message: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: 'User deleted successfully'
    });

  } catch (error) {
    console.error('Delete user error:', error);
    return NextResponse.json(
      { message: 'Failed to delete user' },
      { status: 500 }
    );
  }
}
