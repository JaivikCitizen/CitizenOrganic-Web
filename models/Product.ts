import mongoose, { Schema, models, model } from "mongoose";

const productSchema = new Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    subCategory: { type: String },
    price: { type: Number, required: true },
    unit: { type: String, required: true },
    farmerName: { type: String, required: true },
    farmerDetails: { type: String, required: true },
    productDetails: { type: String, required: true },
    image: { type: String, required: true },
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Product =
  models.Product || model("Product", productSchema);

export default Product;
