//product/route.ts
import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/Mongodb";
import Product from "@/models/Product";
import { v2 as cloudinary } from "cloudinary";

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function GET() {
  console.log('🚀 GET Request received');
  try {
    await connectToDatabase();
    console.log('📡 Database connected');

    const products = await Product.find({}).lean();
    console.log('📦 Products found:', {
      count: products.length,
      isArray: Array.isArray(products),
      sampleProduct: products[0] // Show first product as sample
    });
    
    // Ensure we're returning an array
    if (!Array.isArray(products)) {
      console.warn('⚠️ Products is not an array, returning empty array');
      return NextResponse.json([], { status: 200 });
    }

    // Log the shape of data being returned
    console.log('✅ Returning products array with structure:', {
      totalProducts: products.length,
      firstProductKeys: products[0] ? Object.keys(products[0]) : 'no products',
      dataType: typeof products
    });

    return NextResponse.json(products, { status: 200 });
  } catch (error) {
    console.error('❌ Error in GET:', error);
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(request: Request) {
  console.log('🚀 POST Request received');
  try {
    await connectToDatabase();
    console.log('📡 Database connected');

    const body = await request.json();
    console.log('📦 Request body:', body);

    const product = await Product.create(body);
    console.log('✅ Product created:', product);

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error('❌ Error in POST:', error); // This will show up in Vercel logs
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create product" },
      { status: 500 }
    );
  }
}