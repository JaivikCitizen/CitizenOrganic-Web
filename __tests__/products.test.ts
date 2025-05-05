import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import mongoose from 'mongoose';
import Product from '../models/Product';

describe('Product Model Test', () => {
  beforeAll(async () => {
    try {
      await mongoose.connect(process.env.MONGODB_URI_TEST || 'mongodb://localhost:27017/test', {
        serverSelectionTimeoutMS: 30000,
      });
    } catch (error) {
      console.error('Database connection error:', error);
      throw error;
    }
  }, 30000);

  afterAll(async () => {
    try {
      await mongoose.connection.dropDatabase();
      await mongoose.connection.close();
    } catch (error) {
      console.error('Database cleanup error:', error);
      throw error;
    }
  }, 30000);

  beforeEach(async () => {
    try {
      await Product.deleteMany({});
    } catch (error) {
      console.error('Collection cleanup error:', error);
      throw error;
    }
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
    
    // More comprehensive assertions
    expect(savedProduct).toBeDefined();
    expect(savedProduct._id).toBeDefined();
    expect(savedProduct.name).toBe(validProduct.name);
    expect(savedProduct.category).toBe(validProduct.category);
    expect(savedProduct.price).toBe(validProduct.price);
    expect(savedProduct.unit).toBe(validProduct.unit);
    expect(savedProduct.farmerName).toBe(validProduct.farmerName);
    expect(savedProduct.farmerDetails).toBe(validProduct.farmerDetails);
    expect(savedProduct.productDetails).toBe(validProduct.productDetails);
    expect(savedProduct.image).toBe(validProduct.image);
  });

  // Add negative test case
  it('should fail to save product without required fields', async () => {
    const productWithoutRequired = new Product({});
    
    await expect(productWithoutRequired.save()).rejects.toThrow();
  });
});