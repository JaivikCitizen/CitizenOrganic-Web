import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/Mongodb";
import Product from "@/models/Product";

export async function GET() {
  await connectToDatabase();
  
  try {
    // Fetch all products with only category and subcategory fields
    const products = await Product.find({}, "category subCategory subcategory").lean();

    // Create a map to organize categories and subcategories
    const categoryMap: Record<string, Set<string>> = {};

    products.forEach((product: any) => {
      const category = product.category;
      const subcategory = product.subCategory || product.subcategory;

      if (!category) return;

      // Initialize the category in the map if it doesn't exist
      if (!categoryMap[category]) {
        categoryMap[category] = new Set();
      }

      // Add the subcategory if it exists
      if (subcategory) {
        categoryMap[category].add(subcategory);
      }
    });

    // Convert the map to the desired response format
    const categories = Object.entries(categoryMap).map(([name, subcategories]) => ({
      _id: name.toLowerCase().replace(/\s+/g, '-'),
      name,
      subcategories: Array.from(subcategories).map((sub) => ({
        _id: `${name}-${sub}`.toLowerCase().replace(/\s+/g, '-'),
        name: sub,
      })),
    }));

    return NextResponse.json(categories, { status: 200 });
  } catch (error) {
    console.error("Error aggregating categories:", error);
    return NextResponse.json([], { status: 200 });
  }
}