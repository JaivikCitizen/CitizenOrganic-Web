import mongoose from 'mongoose';
import Users from '@/models/User';
// import bcrypt from 'bcryptjs';

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017";

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable');
}

async function addUser() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    const existingUser = await Users.findOne({ mobile: '9009009001' });
    if (existingUser) {
      console.log('User already exists with this mobile number');
      await mongoose.disconnect();
      return;
    }

    const newUser = new Users({
      fullName: 'Test User',
      email: 'test9009009001@gmail.com',
      mobile: '9009009001',
      address: 'Test Address 123',
      pincode: '110001',
      password: 'India@1947',
      role: 'user',
      authProvider: 'credentials',
    });

    const savedUser = await newUser.save();
    console.log('User created successfully:', {
      id: savedUser._id,
      email: savedUser.email,
      mobile: savedUser.mobile,
    });

    await mongoose.disconnect();
  } catch (error) {
    console.error('Error:', error);
    await mongoose.disconnect();
    process.exit(1);
  }
}

addUser();
