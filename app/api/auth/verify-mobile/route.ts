import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/Mongodb';
import Users from '@/models/User';
import { z } from 'zod';

const verifyMobileSchema = z.object({
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Invalid mobile number'),
  firebaseUid: z.string().optional(),
  type: z.enum(['signup', 'login']),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const validationResult = verifyMobileSchema.safeParse(body);
    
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

    const { mobile, firebaseUid } = validationResult.data;

    await connectToDatabase();

    // Find user by mobile number
    const user = await Users.findOne({ mobile });

    if (!user) {
      return NextResponse.json(
        { message: 'User not found with this mobile number' },
        { status: 404 }
      );
    }

    // Update user with verification info if needed
    const updateData: any = {
      updatedAt: new Date()
    };

    // If Firebase UID is provided, you could store it for future reference
    if (firebaseUid) {
      // You might want to add a firebaseUid field to your user model
      // updateData.firebaseUid = firebaseUid;
    }

    const updatedUser = await Users.findByIdAndUpdate(
      user._id,
      updateData,
      { new: true }
    );

    if (!updatedUser) {
      return NextResponse.json(
        { message: 'Failed to update user' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: 'Mobile number verified successfully',
      user: {
        id: updatedUser._id,
        fullName: updatedUser.fullName,
        email: updatedUser.email,
        mobile: updatedUser.mobile,
        address: updatedUser.address,
        pincode: updatedUser.pincode,
        role: updatedUser.role,
        authProvider: updatedUser.authProvider,
      }
    });

  } catch (error: any) {
    console.error('Verify mobile error:', error);

    return NextResponse.json(
      { message: 'Mobile verification failed. Please try again.' },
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