import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { auth, handlers, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: "credentials",
      credentials: {},
      async authorize(credentials) {
        // TODO: replace with real user lookup
        return null;
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
});
