const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable');
}

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    mobile: {
      type: String,
      trim: true,
    },
    address: {
      type: String,
      trim: true,
    },
    pincode: {
      type: String,
      trim: true,
    },
    password: {
      type: String,
      select: false,
    },
    profileImage: String,
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    authProvider: {
      type: String,
      enum: ['credentials', 'google'],
      default: 'credentials',
    },
    googleId: String,
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

const Users = mongoose.model('User', userSchema);

async function addUser() {
  try {
    console.log('Connecting to:', MONGODB_URI.replace(/:.*@/, ':***@'));
    const connection = await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
    });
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
    console.log('✓ User created successfully!');
    console.log('Details:');
    console.log('  ID:', savedUser._id);
    console.log('  Email:', savedUser.email);
    console.log('  Mobile:', savedUser.mobile);

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  } catch (error) {
    console.error('Error:', error.message);
    await mongoose.disconnect();
    process.exit(1);
  }
}

addUser();
