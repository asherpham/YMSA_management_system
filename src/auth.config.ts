import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  pages: {
    signIn: '/login',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isAdmin = auth?.user?.role === 'ADMIN';
      const isOnDashboard = nextUrl.pathname.startsWith('/dashboard');
      const isOnAdmin = nextUrl.pathname.startsWith('/admin');

      if (isOnAdmin) {
         // Only admin can access /admin
        if (isLoggedIn && isAdmin) return true;
        return false; 
      }

      if (isOnDashboard) {
        if (isLoggedIn) return true;
        return false; // Redirect unauthenticated users to login page
      }
      
      // Default allow
      return true;
    },
    jwt({ token, user }) {
        if (user) {
            token.role = user.role;
            token.sub = user.id;
        }
        return token;
    },
    session({ session, token }) {
        if (token && session.user) {
            session.user.role = token.role as string;
            session.user.id = token.sub as string;
        }
        return session;
    }
  },
  providers: [], // Configured in auth.ts to avoid edge runtime issues with bcrypt if needed
} satisfies NextAuthConfig;
