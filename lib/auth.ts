import NextAuth, { type NextAuthOptions } from 'next-auth'
import BattleNet from 'next-auth/providers/battlenet'
import Discord from 'next-auth/providers/discord'
import Email from 'next-auth/providers/email'
import { PrismaAdapter } from '@next-auth/prisma-adapter'
import { prisma } from './db'
import nodemailer from 'nodemailer'

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  session: { strategy: 'database' },
  providers: [
    (BattleNet as any)({ clientId: process.env.BATTLENET_CLIENT_ID!, clientSecret: process.env.BATTLENET_CLIENT_SECRET! }),
    Discord({ clientId: process.env.DISCORD_CLIENT_ID!, clientSecret: process.env.DISCORD_CLIENT_SECRET! }),
    Email({
      server: {
        host: process.env.EMAIL_SERVER_HOST!,
        port: Number(process.env.EMAIL_SERVER_PORT || 587),
        auth: { user: process.env.EMAIL_SERVER_USER!, pass: process.env.EMAIL_SERVER_PASSWORD! }
      },
      from: process.env.EMAIL_FROM || 'noreply@example.com',
      sendVerificationRequest: async ({ identifier, url }) => {
        const transport = nodemailer.createTransport({
          host: process.env.EMAIL_SERVER_HOST!,
          port: Number(process.env.EMAIL_SERVER_PORT || 587),
          auth: { user: process.env.EMAIL_SERVER_USER!, pass: process.env.EMAIL_SERVER_PASSWORD! }
        })
        await transport.sendMail({ to: identifier, from: process.env.EMAIL_FROM, subject: 'Sign in link', text: `Sign in: ${url}` })
      }
    })
  ],
  callbacks: {
    async session({ session, user }) {
      ;(session as any).user.id = (user as any).id
      ;(session as any).user.role = (user as any).role || 'viewer'
      return session
    }
  }
}

export const auth = NextAuth(authOptions)
