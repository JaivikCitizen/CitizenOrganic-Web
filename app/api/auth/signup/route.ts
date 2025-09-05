import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/Mongodb';
import Users from '@/models/User';
import { z } from 'zod';

const signupSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters').max(100, 'Full name too long'),
  email: z.string().email('Invalid email format'),
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Invalid Indian mobile number'),
  address: z.string().min(10, 'Address must be at least 10 characters').max(500, 'Address too long'),
  pincode: z.string().regex(/^\d{6}$/, 'Pincode must be 6 digits'),
  password: z.string().min(6, 'Password must be at least 6 characters').max(128, 'Password too long'),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate input data
    const validationResult = signupSchema.safeParse(body);
    
    if (!validationResult.success) {
      return NextResponse.json(
        { 
          message: 'Validation failed',
          errors: validationResult.error.errors.map(err => ({
            field: err.path[0],
            message: err.message
          }))
        },
        { status: 400 }
      );
    }

    const { fullName, email, mobile, address, pincode, password } = validationResult.data;

    await connectToDatabase();

    // Check if user already exists with email
    const existingEmailUser = await Users.findOne({ email: email.toLowerCase() });
    if (existingEmailUser) {
      console.log('Signup conflict: Email already exists:', email);
      return NextResponse.json(
        { 
          message: 'An account with this email already exists',
          field: 'email',
          conflictType: 'email_exists'
        },
        { status: 409 }
      );
    }

    // Check if user already exists with mobile
    const existingMobileUser = await Users.findOne({ mobile });
    if (existingMobileUser) {
      console.log('Signup conflict: Mobile already exists:', mobile);
      return NextResponse.json(
        { 
          message: 'An account with this mobile number already exists',
          field: 'mobile',
          conflictType: 'mobile_exists'
        },
        { status: 409 }
      );
    }

    console.log('Creating new user:', { email, mobile, fullName });

    // Create new user
    const newUser = new Users({
      fullName: fullName.trim(),
      email: email.toLowerCase().trim(),
      mobile: mobile.trim(),
      address: address.trim(),
      pincode: pincode.trim(),
      password,
      role: 'user',
      authProvider: 'credentials',
    });

    const savedUser = await newUser.save();
    console.log('User created successfully:', savedUser._id);

    // Return success response (without password)
    return NextResponse.json({
      message: 'Account created successfully',
      user: {
        id: savedUser._id,
        fullName: savedUser.fullName,
        email: savedUser.email,
        mobile: savedUser.mobile,
        address: savedUser.address,
        pincode: savedUser.pincode,
        role: savedUser.role,
        authProvider: savedUser.authProvider,
        createdAt: savedUser.createdAt,
      }
    }, { status: 201 });

  } catch (error: any) {
    console.error('Signup error:', error);

    // Handle MongoDB duplicate key errors
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern || {})[0];
      let message = 'Account already exists';
      
      if (field === 'email') {
        message = 'An account with this email already exists';
      } else if (field === 'mobile') {
        message = 'An account with this mobile number already exists';
      }
      
      return NextResponse.json(
        { message },
        { status: 409 }
      );
    }

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map((err: any) => ({
        field: err.path,
        message: err.message
      }));
      
      return NextResponse.json(
        { 
          message: 'Validation failed',
          errors 
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { message: 'Failed to create account. Please try again.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { message: 'Method not allowed' },
    { status: 405 }
  );
}