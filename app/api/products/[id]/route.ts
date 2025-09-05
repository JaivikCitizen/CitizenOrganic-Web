//api/products/[id]/route.ts
import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/Mongodb";
import Product from "@/models/Product";

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  await connectToDatabase();
  try {
    const body = await request.json();
    const product = await Product.findByIdAndUpdate(
      params.id,
      body,
      { new: true }
    );
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json(product, { status: 200 });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Failed to update product";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  await connectToDatabase();
  try {
    const deletedProduct = await Product.findByIdAndDelete(params.id);
    if (!deletedProduct) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json({ message: "Product deleted successfully" }, { status: 200 });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Failed to delete product";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await connectToDatabase();
    const body = await request.json();
    
    // Log the update request
    console.log('Updating product:', { id: params.id, update: body });

    // First find the product to verify it exists
    const existingProduct = await Product.findById(params.id);
    if (!existingProduct) {
      console.log('Product not found:', params.id);
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    // Update the product
    const updatedProduct = await Product.findByIdAndUpdate(
      params.id,
      { $set: body },
      { 
        new: true, 
        runValidators: true,
        upsert: false 
      }
    );

    if (!updatedProduct) {
      console.log('Failed to update product:', params.id);
      return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
    }

    // Log the updated product
    console.log('Product updated successfully:', updatedProduct);
    
    return NextResponse.json(updatedProduct, { status: 200 });
  } catch (error: unknown) {
    console.error('Error updating product:', error);
    const errorMessage = error instanceof Error ? error.message : "Failed to update product";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  await connectToDatabase();
  try {
    const product = await Product.findById(params.id);
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json(product, { status: 200 });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Failed to fetch product";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}