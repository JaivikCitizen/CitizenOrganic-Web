// api/auth/mobile-login/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/Mongodb';
import Users from '@/models/User';
import jwt from 'jsonwebtoken';
import { z } from 'zod';

// Validation schema for mobile login
const mobileLoginSchema = z.object({
  emailOrMobile: z.string().min(1, 'Email or mobile is required'),
  password: z.string().min(1, 'Password is required'),
});

// JWT secret (using your existing NEXTAUTH_SECRET)
const JWT_SECRET = process.env.NEXTAUTH_SECRET || 'your-jwt-secret-key';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate input data
    const validationResult = mobileLoginSchema.safeParse(body);
    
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

    const { emailOrMobile, password } = validationResult.data;

    await connectToDatabase();

    // Determine if input is email or mobile
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailOrMobile);
    const isMobile = /^[6-9]\d{9}$/.test(emailOrMobile);

    // Build search query
    let searchQuery: any = {};
    
    if (isEmail) {
      searchQuery.email = emailOrMobile.toLowerCase();
    } else if (isMobile) {
      searchQuery.mobile = emailOrMobile;
    } else {
      // Try both email and mobile if format is unclear
      searchQuery = {
        $or: [
          { email: emailOrMobile.toLowerCase() },
          { mobile: emailOrMobile }
        ]
      };
    }

    console.log('Mobile login attempt for:', emailOrMobile);

    // Find user with password field included (since it has select: false)
    const user = await Users.findOne(searchQuery).select('+password');

    if (!user) {
      console.log('User not found for:', emailOrMobile);
      return NextResponse.json(
        { message: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Check if user has a password (Google users might not have one)
    if (!user.password) {
      console.log('User has no password (Google user):', user.email);
      return NextResponse.json(
        { message: 'Please login with Google or set a password first' },
        { status: 401 }
      );
    }

    // Verify password using the model's comparePassword method
    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      console.log('Invalid password for user:', user.email);
      return NextResponse.json(
        { message: 'Invalid credentials' },
        { status: 401 }
      );
    }

    console.log('Login successful for user:', user.email);

    // Update last login timestamp
    await Users.findByIdAndUpdate(user._id, {
      updatedAt: new Date(),
    });

    // Create JWT token
    const tokenPayload = {
      userId: user._id.toString(),
      email: user.email,
      mobile: user.mobile,
      role: user.role,
      fullName: user.fullName,
    };

    const token = jwt.sign(tokenPayload, JWT_SECRET, {
      expiresIn: '30d', // Token expires in 30 days
    });

    // Prepare user data (matching your IUser interface)
    const userData = {
      _id: user._id.toString(),
      fullName: user.fullName,
      email: user.email,
      mobile: user.mobile || '',
      address: user.address || '',
      pincode: user.pincode || '',
      role: user.role,
      authProvider: user.authProvider,
      profileImage: user.profileImage || '',
      googleId: user.googleId,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    // Return success response with token and user data
    return NextResponse.json({
      message: 'Login successful',
      token,
      user: userData,
    }, { status: 200 });

  } catch (error: any) {
    console.error('Mobile login error:', error);

    // Handle specific error types
    if (error.name === 'JsonWebTokenError') {
      return NextResponse.json(
        { message: 'Token generation failed' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: 'Login failed. Please try again.' },
      { status: 500 }
    );
  }
}

// Handle other HTTP methods
export async function GET() {
  return NextResponse.json(
    { message: 'Method not allowed' },
    { status: 405 }
  );
}

export async function PUT() {
  return NextResponse.json(
    { message: 'Method not allowed' },
    { status: 405 }
  );
}

export async function DELETE() {
  return NextResponse.json(
    { message: 'Method not allowed' },
    { status: 405 }
  );
}