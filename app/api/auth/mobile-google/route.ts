// api/auth/mobile-google/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/Mongodb';
import Users from '@/models/User';
import jwt from 'jsonwebtoken';
import { z } from 'zod';

// JWT secret (using your existing NEXTAUTH_SECRET)
const JWT_SECRET = process.env.NEXTAUTH_SECRET || 'your-jwt-secret-key';

// Validation schema for Google token verification
const googleAuthSchema = z.object({
  idToken: z.string().min(1, 'Google ID token is required'),
  accessToken: z.string().optional(),
});

// Profile completion schema
const completeProfileSchema = z.object({
  email: z.string().email('Invalid email format'),
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Invalid Indian mobile number'),
  address: z.string().min(10, 'Address must be at least 10 characters').max(500, 'Address too long'),
  pincode: z.string().regex(/^\d{6}$/, 'Pincode must be 6 digits'),
});

// Function to verify Google ID token
async function verifyGoogleToken(idToken: string) {
  try {
    // Use Google's tokeninfo endpoint to verify the token
    const response = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${idToken}`);
    
    if (!response.ok) {
      throw new Error('Invalid Google token');
    }
    
    const tokenInfo = await response.json();
    
    // Verify the token is for your app
    if (tokenInfo.aud !== process.env.GOOGLE_CLIENT_ID) {
      throw new Error('Token audience mismatch');
    }
    
    return {
      email: tokenInfo.email,
      name: tokenInfo.name,
      picture: tokenInfo.picture,
      googleId: tokenInfo.sub,
    };
  } catch (error) {
    console.error('Google token verification error:', error);
    throw new Error('Failed to verify Google token');
  }
}

// Handle Google Sign-In from mobile
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action } = body;

    // Handle different actions
    if (action === 'google-signin') {
      return await handleGoogleSignIn(body);
    } else if (action === 'complete-profile') {
      return await handleCompleteProfile(body);
    } else {
      return NextResponse.json(
        { message: 'Invalid action' },
        { status: 400 }
      );
    }
  } catch (error: any) {
    console.error('Mobile Google auth error:', error);
    return NextResponse.json(
      { message: 'Authentication failed. Please try again.' },
      { status: 500 }
    );
  }
}

// Handle Google Sign-In
async function handleGoogleSignIn(body: any) {
  try {
    // Validate input
    const validationResult = googleAuthSchema.safeParse(body);
    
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

    const { idToken } = validationResult.data;

    // Verify Google token
    const googleUser = await verifyGoogleToken(idToken);
    console.log('Google user verified:', googleUser.email);

    await connectToDatabase();

    // Check if user exists
    let user = await Users.findOne({ email: googleUser.email });

    if (user) {
      // Existing user - check if profile is complete
      console.log('Existing Google user found:', user.email);
      
      // Update last login and Google info
      await Users.findByIdAndUpdate(user._id, {
        updatedAt: new Date(),
        authProvider: 'google',
        profileImage: googleUser.picture || user.profileImage,
        googleId: googleUser.googleId,
      });

      // Check if profile is complete
      if (!user.mobile || !user.address || !user.pincode) {
        console.log('User profile incomplete');
        return NextResponse.json({
          message: 'Profile incomplete',
          requiresCompletion: true,
          user: {
            email: user.email,
            fullName: user.fullName,
            profileImage: googleUser.picture,
          }
        }, { status: 202 }); // 202 = Accepted but requires action
      }

      // Profile is complete - generate JWT token
      const tokenPayload = {
        userId: user._id.toString(),
        email: user.email,
        mobile: user.mobile,
        role: user.role,
        fullName: user.fullName,
      };

      const token = jwt.sign(tokenPayload, JWT_SECRET, {
        expiresIn: '30d',
      });

      // Prepare complete user data
      const userData = {
        _id: user._id.toString(),
        fullName: user.fullName,
        email: user.email,
        mobile: user.mobile,
        address: user.address,
        pincode: user.pincode,
        role: user.role,
        authProvider: user.authProvider,
        profileImage: googleUser.picture || user.profileImage,
        googleId: user.googleId,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      };

      return NextResponse.json({
        message: 'Login successful',
        token,
        user: userData,
      }, { status: 200 });

    } else {
      // New user - create with incomplete profile
      console.log('Creating new Google user:', googleUser.email);
      
      const newUser = new Users({
        fullName: googleUser.name,
        email: googleUser.email,
        profileImage: googleUser.picture,
        googleId: googleUser.googleId,
        authProvider: 'google',
        role: 'user',
        // These will be filled during profile completion
        mobile: undefined,
        address: undefined,
        pincode: undefined,
      });

      const savedUser = await newUser.save();
      console.log('New Google user created:', savedUser._id);

      return NextResponse.json({
        message: 'Account created, profile completion required',
        requiresCompletion: true,
        user: {
          email: savedUser.email,
          fullName: savedUser.fullName,
          profileImage: googleUser.picture,
        }
      }, { status: 201 }); // 201 = Created but requires completion
    }

  } catch (error: any) {
    console.error('Google sign-in error:', error);
    
    if (error.message.includes('verify')) {
      return NextResponse.json(
        { message: 'Invalid Google credentials' },
        { status: 401 }
      );
    }

    throw error; // Re-throw to be caught by main handler
  }
}

// Handle profile completion for Google users
async function handleCompleteProfile(body: any) {
  try {
    // Validate profile data
    const validationResult = completeProfileSchema.safeParse(body);
    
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

    const { email, mobile, address, pincode } = validationResult.data;

    await connectToDatabase();

    // Check if mobile number is already used by another user
    const existingMobileUser = await Users.findOne({ 
      mobile,
      email: { $ne: email } // Exclude current user's email
    });

    if (existingMobileUser) {
      return NextResponse.json(
        { message: 'This mobile number is already registered with another account' },
        { status: 409 }
      );
    }

    // Find the incomplete Google user
    const user = await Users.findOne({ email });

    if (!user) {
      return NextResponse.json(
        { message: 'User not found. Please sign in again.' },
        { status: 404 }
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
        runValidators: true
      }
    );

    if (!updatedUser) {
      return NextResponse.json(
        { message: 'Failed to update user profile' },
        { status: 500 }
      );
    }

    console.log('Google user profile completed:', email);

    // Generate JWT token for the completed user
    const tokenPayload = {
      userId: updatedUser._id.toString(),
      email: updatedUser.email,
      mobile: updatedUser.mobile,
      role: updatedUser.role,
      fullName: updatedUser.fullName,
    };

    const token = jwt.sign(tokenPayload, JWT_SECRET, {
      expiresIn: '30d',
    });

    // Prepare complete user data
    const userData = {
      _id: updatedUser._id.toString(),
      fullName: updatedUser.fullName,
      email: updatedUser.email,
      mobile: updatedUser.mobile,
      address: updatedUser.address,
      pincode: updatedUser.pincode,
      role: updatedUser.role,
      authProvider: updatedUser.authProvider,
      profileImage: updatedUser.profileImage || '',
      googleId: updatedUser.googleId,
      createdAt: updatedUser.createdAt,
      updatedAt: updatedUser.updatedAt,
    };

    return NextResponse.json({
      message: 'Profile completed successfully',
      token,
      user: userData,
    }, { status: 200 });

  } catch (error: any) {
    console.error('Profile completion error:', error);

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

    throw error; // Re-throw to be caught by main handler
  }
}

// Handle other HTTP methods
export async function GET() {
  return NextResponse.json(
    { message: 'Method not allowed. Use POST for Google authentication.' },
    { status: 405 }
  );
}

export async function PUT() {
  return NextResponse.json(
    { message: 'Method not allowed. Use POST for Google authentication.' },
    { status: 405 }
  );
}

export async function DELETE() {
  return NextResponse.json(
    { message: 'Method not allowed. Use POST for Google authentication.' },
    { status: 405 }
  );
}