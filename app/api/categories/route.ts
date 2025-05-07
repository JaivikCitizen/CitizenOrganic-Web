import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/Mongodb";
import Product from "@/models/Product";

export async function GET() {
  await connectToDatabase();
  try {
    // Fetch all products
    const products = await Product.find({}, "category subCategory subcategory").lean();

    // Aggregate categories and subcategories
    const categoryMap: Record<string, Set<string>> = {};

    products.forEach((prod: any) => {
      const cat = prod.category;
      // Prefer subCategory, fallback to subcategory
      const sub = prod.subCategory || prod.subcategory;
      if (!cat) return;
      if (!categoryMap[cat]) categoryMap[cat] = new Set();
      if (sub) categoryMap[cat].add(sub);
    });

    // Convert to desired format
    const categories = Object.entries(categoryMap).map(([name, subSet]) => ({
      _id: name,
      name,
      subcategories: Array.from(subSet).map((sub) => ({
        _id: `${name}-${sub}`,
        name: sub,
      })),
    }));

    return NextResponse.json(categories, { status: 200 });
  } catch (error) {
    console.error("Error aggregating categories:", error);
    return NextResponse.json([], { status: 200 });
  }
}