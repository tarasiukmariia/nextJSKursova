/* eslint-disable @typescript-eslint/no-explicit-any */
// src/lib/auth.ts
import type { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        const user = await prisma.user.findUnique({ where: { email: credentials.email } });
        if (!user) return null;
        const ok = bcrypt.compareSync(credentials.password, user.passwordHash);
        if (!ok) return null;

        // 🔑 ОБОВʼЯЗКОВО повертаємо id та role
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role, // "ADMIN" | "USER"
        } as any;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      // при логіні переносимо поля у JWT
      if (user) {
        token.id = (user as any).id;
        token.role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      // при кожному запиті прокидуємо в session.user
      if (session.user) {
        (session.user as any).id = token.id as string;
        (session.user as any).role = token.role as "ADMIN" | "USER";
      }
      return session;
    },
    // опційно: завжди після логіну/логауту повертатися на головну
    async redirect({ baseUrl }) {
      return baseUrl;
    },
  },
};
