// Third-party Imports
import CredentialsProvider from 'next-auth/providers/credentials'

import AuthService from '@/services/authService'

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {},
      async authorize(credentials) {
        const { email, password } = credentials
        try {
          const res = await AuthService.login({ email, password })
          return res
        } catch (e) {
          throw new Error(e?.message || "Invalid credentials")
        }
      }
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60 // 30 days
  },
  pages: {
    signIn: '/login'
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.data.accessToken
        token.user = user.data.user
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.accessToken = token.accessToken
        session.user = token.user
      }
      return session
    }
  }
}
