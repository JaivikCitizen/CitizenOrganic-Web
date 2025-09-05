import NextAuth from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      name?: string | null
      email?: string | null
      image?: string | null
      fullName?: string
      mobile?: string
      address?: string
      pincode?: string
      role?: string
      isEmailVerified?: boolean
      isMobileVerified?: boolean
      profileComplete?: boolean
      authProvider?: string
    }
  }

  interface User {
    id: string
    name?: string | null
    email?: string | null
    image?: string | null
    fullName?: string
    mobile?: string
    address?: string
    pincode?: string
    role?: string
    isEmailVerified?: boolean
    isMobileVerified?: boolean
    profileComplete?: boolean
    authProvider?: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string
    fullName?: string
    mobile?: string
    address?: string
    pincode?: string
    role?: string
    isEmailVerified?: boolean
    isMobileVerified?: boolean
    profileComplete?: boolean
    authProvider?: string
  }
}