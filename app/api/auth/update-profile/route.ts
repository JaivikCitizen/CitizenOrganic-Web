// api/auth/update-profile/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/Mongodb';
import Users from '@/models/User';
import jwt from 'jsonwebtoken';
import { z } from 'zod';

// JWT secret (using your existing NEXTAUTH_SECRET)
const JWT_SECRET = process.env.NEXTAUTH_SECRET || 'your-jwt-secret-key';

// Validation schema for profile updates (all fields optional)
const updateProfileSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters').max(100, 'Full name too long').optional(),
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Invalid Indian mobile number').optional(),
  address: z.string().min(10, 'Address must be at least 10 characters').max(500, 'Address too long').optional(),
  pincode: z.string().regex(/^\d{6}$/, 'Pincode must be 6 digits').optional(),
  profileImage: z.string().url('Invalid image URL').optional(),
});

// Function to verify JWT token
function verifyToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    console.error('Token verification error:', error);
    return null;
  }
}

export async function PATCH(request: NextRequest) {
  try {
    // Get authorization header
    const authHeader = request.headers.get('authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { message: 'Authorization token required' },
        { status: 401 }
      );
    }

    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token) as any;

    if (!decoded || !decoded.userId) {
      return NextResponse.json(
        { message: 'Invalid or expired token' },
        { status: 401 }
      );
    }

    const body = await request.json();
    
    // Validate input data
    const validationResult = updateProfileSchema.safeParse(body);
    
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

    const updateData = validationResult.data;

    // Remove undefined fields
    const cleanUpdateData = Object.fromEntries(
      Object.entries(updateData).filter(([_, value]) => value !== undefined)
    );

    if (Object.keys(cleanUpdateData).length === 0) {
      return NextResponse.json(
        { message: 'No valid fields to update' },
        { status: 400 }
      );
    }

    await connectToDatabase();

    // Check if mobile number is being updated and already exists
    if (cleanUpdateData.mobile) {
      const existingMobileUser = await Users.findOne({ 
        mobile: cleanUpdateData.mobile,
        _id: { $ne: decoded.userId } // Exclude current user
      });

      if (existingMobileUser) {
        return NextResponse.json(
          { 
            message: 'This mobile number is already registered with another account',
            field: 'mobile'
          },
          { status: 409 }
        );
      }
    }

    console.log('Updating profile for user:', decoded.userId);

    // Update user profile
    const updatedUser = await Users.findByIdAndUpdate(
      decoded.userId,
      {
        ...cleanUpdateData,
        updatedAt: new Date()
      },
      { 
        new: true,
        runValidators: true // Ensure model validations run
      }
    );

    if (!updatedUser) {
      return NextResponse.json(
        { message: 'User not found' },
        { status: 404 }
      );
    }

    console.log('Profile updated successfully for:', updatedUser.email);

    // Prepare updated user data (without password)
    const userData = {
      _id: updatedUser._id.toString(),
      fullName: updatedUser.fullName,
      email: updatedUser.email,
      mobile: updatedUser.mobile || '',
      address: updatedUser.address || '',
      pincode: updatedUser.pincode || '',
      role: updatedUser.role,
      authProvider: updatedUser.authProvider,
      profileImage: updatedUser.profileImage || '',
      googleId: updatedUser.googleId,
      createdAt: updatedUser.createdAt,
      updatedAt: updatedUser.updatedAt,
    };

    return NextResponse.json({
      message: 'Profile updated successfully',
      user: userData,
    }, { status: 200 });

  } catch (error: any) {
    console.error('Update profile error:', error);

    // Handle MongoDB duplicate key errors
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern || {})[0];
      const message = field === 'mobile' 
        ? 'This mobile number is already registered' 
        : 'This information is already registered';
      
      return NextResponse.json(
        { message, field },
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

    // Handle JWT errors
    if (error.name === 'JsonWebTokenError') {
      return NextResponse.json(
        { message: 'Invalid token' },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { message: 'Failed to update profile. Please try again.' },
      { status: 500 }
    );
  }
}

// Handle other HTTP methods
export async function GET() {
  return NextResponse.json(
    { message: 'Method not allowed. Use PATCH to update profile.' },
    { status: 405 }
  );
}

export async function POST() {
  return NextResponse.json(
    { message: 'Method not allowed. Use PATCH to update profile.' },
    { status: 405 }
  );
}

export async function PUT() {
  return NextResponse.json(
    { message: 'Method not allowed. Use PATCH to update profile.' },
    { status: 405 }
  );
}

export async function DELETE() {
  return NextResponse.json(
    { message: 'Method not allowed. Use PATCH to update profile.' },
    { status: 405 }
  );
}