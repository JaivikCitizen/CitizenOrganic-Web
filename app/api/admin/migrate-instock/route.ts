// app/api/admin/migrate-instock/route.ts
import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/Mongodb";
import Product from "@/models/Product";

export async function POST() {
  await connectToDatabase();

  const result = await Product.updateMany(
    { inStock: { $exists: false } },
    { $set: { inStock: true } }
  );

  return NextResponse.json({
    success: true,
    modified: result.modifiedCount,
  });
}
