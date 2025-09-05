import NextAuth from 'next-auth';
import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import connectToDatabase from '@/lib/Mongodb';
import Users from '@/models/User';

const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        mobile: { label: 'Mobile', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.password) {
          throw new Error('Password is required');
        }

        if (!credentials?.email && !credentials?.mobile) {
          throw new Error('Email or mobile number is required');
        }

        try {
          await connectToDatabase();

          // Build query - allow login with either email or mobile
          const query: any = {};
          if (credentials.email) {
            query.email = credentials.email.toLowerCase();
          }
          if (credentials.mobile) {
            query.mobile = credentials.mobile;
          }

          // Use $or if both email and mobile are provided
          const searchQuery = credentials.email && credentials.mobile 
            ? { $or: [{ email: credentials.email.toLowerCase() }, { mobile: credentials.mobile }] }
            : query;

          const user = await Users.findOne(searchQuery).select('+password');

          if (!user) {
            throw new Error('Invalid credentials');
          }

          // Verify password
          const isPasswordValid = await user.comparePassword(credentials.password);

          if (!isPasswordValid) {
            throw new Error('Invalid credentials');
          }

          // Update last login on successful login
          await Users.findByIdAndUpdate(user._id, {
            $set: { updatedAt: new Date() },
          });

          return {
            id: user._id.toString(),
            name: user.fullName,
            email: user.email,
            image: user.profileImage,
            fullName: user.fullName,
            mobile: user.mobile,
            address: user.address,
            pincode: user.pincode,
            role: user.role,
            authProvider: user.authProvider,
          };
        } catch (error: any) {
          throw new Error(error.message || 'Authentication failed');
        }
      },
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  jwt: {
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === 'google') {
        try {
          await connectToDatabase();
          console.log('Google user data:', { email: user.email, name: user.name });

          const existingUser = await Users.findOne({ email: user.email });
          console.log('Existing user found:', !!existingUser);

          if (existingUser) {
            // User exists - check if profile is complete
            if (!existingUser.mobile || !existingUser.address || !existingUser.pincode) {
              console.log('User profile incomplete, redirecting to complete profile');
              return `/Auth/complete-profile?email=${encodeURIComponent(user.email!)}&name=${encodeURIComponent(user.name!)}&incomplete=true`;
            }
            
            console.log('User profile complete, updating login info');
            await Users.findByIdAndUpdate(existingUser._id, {
              updatedAt: new Date(),
              authProvider: 'google',
              profileImage: user.image || existingUser.profileImage,
            });
            
            // Update user object with complete data for session
            user.fullName = existingUser.fullName;
            user.mobile = existingUser.mobile;
            user.address = existingUser.address;
            user.pincode = existingUser.pincode;
            user.role = existingUser.role;
            
            return true;
          } else {
            console.log('Creating new Google user');
            try {
              const newUserData = {
                fullName: user.name || '',
                email: user.email,
                mobile: undefined,
                address: undefined,
                pincode: undefined,
                profileImage: user.image,
                googleId: account.providerAccountId,
                authProvider: 'google',
              };
              
              console.log('New user data:', newUserData);
              const newUser = new Users(newUserData);
              const savedUser = await newUser.save();
              console.log('User created successfully:', savedUser._id);
              
              return `/Auth/complete-profile?email=${encodeURIComponent(user.email!)}&name=${encodeURIComponent(user.name!)}`;
            } catch (saveError: any) {
              console.error('Error creating Google user:', saveError);
              return false;
            }
          }
        } catch (error) {
          console.error('Google sign-in error:', error);
          return false;
        }
      }

      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.fullName = user.fullName ?? user.name ?? '';
        token.mobile = user.mobile;
        token.address = user.address;
        token.pincode = user.pincode;
        token.role = user.role;
        token.authProvider = user.authProvider;
      }

      // Refresh user data on each token access
      if (token.email) {
        try {
          await connectToDatabase();
          const dbUser = await Users.findOne({ email: token.email });
          if (dbUser) {
            token.id = dbUser._id.toString();
            token.fullName = dbUser.fullName;
            token.mobile = dbUser.mobile;
            token.address = dbUser.address;
            token.pincode = dbUser.pincode;
            token.role = dbUser.role;
            token.authProvider = dbUser.authProvider;
            token.name = dbUser.fullName;
            token.picture = dbUser.profileImage;
          }
        } catch (error) {
          console.error('JWT callback error:', error);
        }
      }

      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.sub as string;
        session.user.fullName = token.fullName as string;
        session.user.mobile = token.mobile as string;
        session.user.address = token.address as string;
        session.user.pincode = token.pincode as string;
        session.user.role = token.role as string;
        session.user.authProvider = token.authProvider as string;
      }

      return session;
    },
    async redirect({ url, baseUrl }) {
      // Handle complete profile redirects
      if (url.startsWith('/Auth/complete-profile') || url.startsWith('/Auth/complete-profile')) {
        return url;
      }
      
      if (url.startsWith('/')) return `${baseUrl}${url}`;
      else if (new URL(url).origin === baseUrl) return url;
      return baseUrl + '/dashboard';
    },
  },
  pages: {
    signIn: '/Auth',
    error: '/Auth',
  },
  events: {
    async signIn({ user }) {
      if (user.email) {
        try {
          await connectToDatabase();
          await Users.findOneAndUpdate(
            { email: user.email },
            { updatedAt: new Date() }
          );
        } catch (error) {
          console.error('Sign-in event error:', error);
        }
      }
    },
  },
  debug: process.env.NODE_ENV === 'development',
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
export { authOptions };