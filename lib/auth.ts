import { PrismaAdapter } from "@auth/prisma-adapter";
import { compare } from "bcrypt";
import GoogleProvider from "next-auth/providers/google";
import AppleProvider from "next-auth/providers/apple";
import CredentialsProvider from "next-auth/providers/credentials";
import type { NextAuthOptions } from "next-auth";
import prisma from "@/lib/db";
import { z } from "zod";

const providers: NextAuthOptions["providers"] = [
  GoogleProvider({
    clientId: process.env.GOOGLE_CLIENT_ID || "",
    clientSecret:
      process.env.GOOGLE_CLIENT_SECRET || process.env.GOOGLE_SECRET || "",
    allowDangerousEmailAccountLinking: true,
  }),
  CredentialsProvider({
    name: "Credentials",
    credentials: {
      email: { label: "Email", type: "email" },
      password: { label: "Password", type: "password" },
    },
    async authorize(credentials) {
      const schema = z.object({
        email: z.string().email(),
        password: z.string().min(6),
      });
      const parsed = schema.safeParse(credentials);
      if (!parsed.success) return null;
      const { email, password } = parsed.data;
      const user = await prisma.user.findUnique({ where: { email } });
      if (!user?.passwordHash) return null;
      const ok = await compare(password, user.passwordHash);
      if (!ok) return null;
      return {
        id: user.id,
        email: user.email ?? undefined,
        name: user.name ?? undefined,
      };
    },
  }),
] as const;

if (process.env.APPLE_CLIENT_ID && process.env.APPLE_CLIENT_SECRET) {
  providers.unshift(
    AppleProvider({
      clientId: process.env.APPLE_CLIENT_ID,
      clientSecret: process.env.APPLE_CLIENT_SECRET,
      allowDangerousEmailAccountLinking: true,
    })
  );
}

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  providers,
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.userId = user.id;
        const current = await prisma.user.findUnique({
          where: { id: user.id },
          include: { plan: true },
        });
        token.planId = current?.planId ?? "free";

        token.name = current?.name ?? user.name ?? token.name;
        token.email = current?.email ?? user.email ?? token.email;
        token.picture =
          current?.image ?? (token as { picture?: string }).picture;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.userId as string | undefined;
        session.user.planId = (token.planId as string | undefined) ?? "free";

        session.user.name =
          (token.name as string | undefined) ?? session.user.name;
        session.user.email =
          (token.email as string | undefined) ?? session.user.email;

        session.user.image =
          (session.user.image as string | undefined) ??
          ((token as { picture?: string }).picture as string | undefined);
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
  secret: process.env.NEXTAUTH_SECRET,
};
