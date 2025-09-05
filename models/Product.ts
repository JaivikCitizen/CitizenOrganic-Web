import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  subCategory: { type: String }, // <-- Use camelCase
  price: { type: Number, required: true },
  unit: { type: String, required: true },
  farmerName: { type: String, required: true },
  farmerDetails: { type: String, required: true },
  productDetails: { type: String, required: true },
  image: { type: String, required: true },
  inStock: { type: Boolean, default: true, required: true },
}, { timestamps: true });

// Add a migration to set inStock to true for all existing products
const migrateInStock = async () => {
  try {
    await mongoose.model("Product").updateMany(
      { inStock: { $exists: false } },
      { $set: { inStock: true } }
    );
    console.log("Migration completed: Set inStock to true for all existing products");
  } catch (error) {
    console.error("Migration failed:", error);
  }
};

// Run migration when the model is first loaded
migrateInStock();

const Product = mongoose.models.Product || mongoose.model("Product", productSchema);

export default Product;