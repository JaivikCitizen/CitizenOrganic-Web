import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/Mongodb";
import Product from "@/models/Product";

export async function GET() {
  try {
    await connectToDatabase();
    const totalProducts = await Product.countDocuments();
    
    return NextResponse.json({
      totalProducts,
      // Add other summary data as needed
    });
  } catch (error) {
    console.error("Error fetching admin summary:", error);
    return NextResponse.json(
      { error: "Failed to fetch summary" },
      { status: 500 }
    );
  }
}