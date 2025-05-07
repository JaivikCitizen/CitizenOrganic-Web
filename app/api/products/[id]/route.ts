import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import connectToDatabase from "@/lib/Mongodb";
import Product from "@/models/Product";

interface RouteParams {
  params: {
    id: string;
  };
}

export async function PUT(req: NextRequest, context: RouteParams) {
  await connectToDatabase();
  try {
    const body = await req.json();
    const product = await Product.findByIdAndUpdate(
      context.params.id,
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

export async function DELETE(req: NextRequest, context: RouteParams) {
  await connectToDatabase();
  try {
    const deletedProduct = await Product.findByIdAndDelete(context.params.id);
    if (!deletedProduct) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json({ message: "Product deleted successfully" }, { status: 200 });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Failed to delete product";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, context: RouteParams) {
  await connectToDatabase();
  try {
    const body = await req.json();
    const product = await Product.findByIdAndUpdate(
      context.params.id,
      { $set: body },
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