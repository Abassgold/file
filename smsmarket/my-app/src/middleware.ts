import { NextResponse, NextRequest } from 'next/server';
import verifyRole from './middlewares/verifyRole';
import authMiddleware from './middlewares/authMidleware';

export async function middleware(req: NextRequest) {
  const token = req.cookies.get('authToken')?.value;
  const isAuthenticated = await authMiddleware(token);

  if (req.nextUrl.pathname.startsWith('/user') && !isAuthenticated) {
    return NextResponse.redirect(new URL('/signin', req.url));
  }

  if (req.nextUrl.pathname.startsWith('/admin') && (!isAuthenticated || !verifyRole(isAuthenticated.role))) {
    return NextResponse.redirect(new URL('/signin', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/user/:path*', '/admin/:path*']
};
