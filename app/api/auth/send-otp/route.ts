import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/Mongodb';
import User from '@/models/User';
import { z } from 'zod';

const sendOTPSchema = z.object({
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Invalid Indian mobile number'),
  type: z.enum(['signup', 'login', 'verification']).default('verification'),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const validationResult = sendOTPSchema.safeParse(body);
    
    if (!validationResult.success) {
      return NextResponse.json(
        { 
          message: 'Invalid mobile number',
          error: validationResult.error.errors[0].message 
        },
        { status: 400 }
      );
    }

    const { mobile, type } = validationResult.data;

    await connectToDatabase();

    if (type === 'signup') {
      const existingUser = await User.findOne({ mobile });
      if (existingUser) {
        return NextResponse.json(
          { message: 'User with this mobile number already exists' },
          { status: 409 }
        );
      }
    }

    if (type === 'login') {
      const existingUser = await User.findOne({ mobile });
      if (!existingUser) {
        return NextResponse.json(
          { message: 'No account found with this mobile number' },
          { status: 404 }
        );
      }
    }

    return NextResponse.json({
      message: 'Ready to send OTP via Firebase',
      mobile: mobile,
      type: type,
      instructions: 'Use Firebase Phone Auth on frontend to send OTP'
    });

  } catch (error: any) {
    console.error('Send OTP API error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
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