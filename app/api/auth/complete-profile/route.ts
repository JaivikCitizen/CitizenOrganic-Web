import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/Mongodb';
import Users from '@/models/User';
import { z } from 'zod';

const completeProfileSchema = z.object({
  email: z.string().email('Invalid email format'),
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Invalid Indian mobile number'),
  address: z.string().min(10, 'Address must be at least 10 characters').max(500, 'Address too long'),
  pincode: z.string().regex(/^\d{6}$/, 'Pincode must be 6 digits'),
});

export async function POST(request: NextRequest) {
  try {
    // Parse request body with error handling
    let body;
    try {
      body = await request.json();
    } catch (parseError) {
      console.error('JSON parsing error:', parseError);
      return NextResponse.json(
        { message: 'Invalid JSON format' },
        { status: 400 }
      );
    }

    console.log('Received profile completion request for:', body.email);
    
    const validationResult = completeProfileSchema.safeParse(body);
    
    if (!validationResult.success) {
      console.error('Validation failed:', validationResult.error.errors);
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

    const { email, mobile, address, pincode } = validationResult.data;

    // Connect to database
    await connectToDatabase();

    // Check if mobile number is already used by another user
    const existingMobileUser = await Users.findOne({ 
      mobile,
      email: { $ne: email } // Exclude current user's email
    });

    if (existingMobileUser) {
      console.log('Mobile number conflict:', mobile);
      return NextResponse.json(
        { message: 'This mobile number is already registered with another account' },
        { status: 409 }
      );
    }

    // Find the incomplete Google user
    const user = await Users.findOne({ email });

    if (!user) {
      console.error('User not found:', email);
      return NextResponse.json(
        { message: 'User not found. Please sign in again.' },
        { status: 404 }
      );
    }

    // Check if user profile is already complete
    if (user.mobile && user.address && user.pincode) {
      console.log('Profile already complete for:', email);
      return NextResponse.json(
        { 
          message: 'Profile already completed',
          user: {
            id: user._id,
            fullName: user.fullName,
            email: user.email,
            mobile: user.mobile,
            address: user.address,
            pincode: user.pincode,
            role: user.role,
            authProvider: user.authProvider
          }
        },
        { status: 200 }
      );
    }

    // Update user with complete profile
    const updatedUser = await Users.findByIdAndUpdate(
      user._id,
      {
        mobile,
        address,
        pincode,
        updatedAt: new Date()
      },
      { 
        new: true,
        runValidators: true // Ensure model validations run
      }
    );

    if (!updatedUser) {
      console.error('Failed to update user:', user._id);
      return NextResponse.json(
        { message: 'Failed to update user profile' },
        { status: 500 }
      );
    }

    console.log('Profile completed successfully for:', email);

    return NextResponse.json({
      message: 'Profile completed successfully',
      user: {
        id: updatedUser._id,
        fullName: updatedUser.fullName,
        email: updatedUser.email,
        mobile: updatedUser.mobile,
        address: updatedUser.address,
        pincode: updatedUser.pincode,
        role: updatedUser.role,
        authProvider: updatedUser.authProvider
      }
    });

  } catch (error: any) {
    console.error('Complete profile error:', error);

    // Handle MongoDB duplicate key errors
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern || {})[0];
      const message = field === 'mobile' 
        ? 'This mobile number is already registered' 
        : 'This information is already registered';
      
      return NextResponse.json(
        { message },
        { status: 409 }
      );
    }

    // Handle MongoDB validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map((err: any) => ({
        field: err.path,
        message: err.message
      }));
      
      return NextResponse.json(
        { 
          message: 'Validation failed',
          errors: validationErrors
        },
        { status: 400 }
      );
    }

    // Handle MongoDB connection errors
    if (error.name === 'MongoError' || error.name === 'MongoNetworkError') {
      return NextResponse.json(
        { message: 'Database connection error. Please try again.' },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { message: 'Failed to complete profile. Please try again.' },
      { status: 500 }
    );
  }
}

// Handle other HTTP methods
export async function GET() {
  return NextResponse.json(
    { message: 'Method not allowed. Use POST to complete profile.' },
    { status: 405 }
  );
}

export async function PUT() {
  return NextResponse.json(
    { message: 'Method not allowed. Use POST to complete profile.' },
    { status: 405 }
  );
}

export async function DELETE() {
  return NextResponse.json(
    { message: 'Method not allowed. Use POST to complete profile.' },
    { status: 405 }
  );
}