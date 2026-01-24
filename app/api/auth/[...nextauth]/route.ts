// @ts-nocheck

import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import connectToDatabase from '@/lib/Mongodb';
import Users from '@/models/User';

const authOptions = {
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
  const creds = credentials as {
    email?: string;
    mobile?: string;
    password?: string;
  };
        if (!credentials?.password) {
          throw new Error('Password is required');
        }

        if (!credentials?.email && !credentials?.mobile) {
          throw new Error('Email or mobile number is required');
        }

        await connectToDatabase();

        if (!creds.password) throw new Error('Password is required');
        if (!creds.email && !creds.mobile) throw new Error('Email or mobile number is required');


        const query: any = {};

if (creds.email) query.email = creds.email;
if (creds.mobile) query.mobile = creds.mobile;

const user = await Users.findOne(query).select('+password');

        if (!user) throw new Error('Invalid credentials');

        const isPasswordValid = await user.comparePassword(credentials.password);
        if (!isPasswordValid) throw new Error('Invalid credentials');

        await Users.findByIdAndUpdate(user._id, { updatedAt: new Date() });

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
      },
    }),
  ],

  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60,
  },

  jwt: {
    maxAge: 30 * 24 * 60 * 60,
  },

  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === 'google') {
        await connectToDatabase();

        const existingUser = await Users.findOne({ email: user.email });

        if (existingUser) {
          if (!existingUser.mobile || !existingUser.address || !existingUser.pincode) {
            return `/Auth/complete-profile?email=${encodeURIComponent(user.email!)}&name=${encodeURIComponent(user.name!)}`;
          }

          await Users.findByIdAndUpdate(existingUser._id, {
            updatedAt: new Date(),
            authProvider: 'google',
            profileImage: user.image || existingUser.profileImage,
          });

          Object.assign(user, {
            fullName: existingUser.fullName,
            mobile: existingUser.mobile,
            address: existingUser.address,
            pincode: existingUser.pincode,
            role: existingUser.role,
          });

          return true;
        }

        await Users.create({
          fullName: user.name,
          email: user.email,
          profileImage: user.image,
          googleId: account.providerAccountId,
          authProvider: 'google',
        });

        return `/Auth/complete-profile?email=${encodeURIComponent(user.email!)}&name=${encodeURIComponent(user.name!)}`;
      }

      return true;
    },

    async jwt({ token, user }) {
      if (user) Object.assign(token, user);
      return token;
    },

    async session({ session, token }) {
      session.user = { ...session.user, ...token } as any;
      return session;
    },
  },

  pages: {
    signIn: '/Auth',
    error: '/Auth',
  },

  debug: process.env.NODE_ENV === 'development',
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
export { authOptions };
