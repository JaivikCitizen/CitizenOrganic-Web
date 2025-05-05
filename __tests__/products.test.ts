import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import mongoose from 'mongoose';
import Product from '../models/Product';

describe('Product Model Test', () => {
  // Connect once before all tests
  beforeAll(async () => {
    await mongoose.connect(process.env.MONGODB_URI_TEST || 'mongodb://localhost:27017/test', {
      serverSelectionTimeoutMS: 30000,
    });
  }, 30000);

  // Cleanup after all tests
  afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
  }, 30000);

  // Clear products before each test
  beforeEach(async () => {
    await Product.deleteMany({});
  });

  it('should create & save product successfully', async () => {
    const validProduct = new Product({
      name: "Organic Tomatoes",
      category: "Vegetables",
      price: 40,
      unit: "kg",
      farmerName: "John Doe",
      farmerDetails: "Organic farmer from Maharashtra",
      productDetails: "Fresh organic tomatoes",
      image: "https://example.com/image.jpg"
    });
    
    const savedProduct = await validProduct.save();
    expect(savedProduct._id).toBeDefined();
    expect(savedProduct.name).toBe(validProduct.name);
    expect(savedProduct.price).toBe(40);
  });
});