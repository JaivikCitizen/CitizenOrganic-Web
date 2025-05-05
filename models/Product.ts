import mongoose, { Schema, model, models } from "mongoose";

const ProductSchema = new Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    subCategory: { type: String },
    price: { type: String, required: true }, // e.g., "₹120 / kg" or "₹50 / 500g"
    farmerName: { type: String, required: true },
    farmerDetails: { type: String, required: true },
    productDetails: { type: String, required: true },
    image: { type: String, required: true }, // Cloudinary image URL
  },
  { timestamps: true }
);

const Product = models.Product || model("Product", ProductSchema);

export default Product;