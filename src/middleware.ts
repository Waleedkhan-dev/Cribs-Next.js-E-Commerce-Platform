import { verifyToken } from '@/lib/user';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
  const token = req.cookies.get('token')?.value;
  const { pathname } = req.nextUrl;

  console.log('Token from cookies:', token);

  if (
    pathname.startsWith('/pages/register') ||
    pathname.startsWith('/pages/login') ||
    pathname.startsWith('/pages/forgetpassword')
  ) {
    if (token) {
      const decoded = await verifyToken(token);
      if (decoded) {
        return NextResponse.redirect(new URL('/', req.url));
      }
    }
    return NextResponse.next();
  }

  if (!token) {
    return NextResponse.redirect(new URL('/pages/login', req.url));
  }

  const decoded = await verifyToken(token);
  if (!decoded) {
    const res = NextResponse.redirect(new URL('/pages/login', req.url));
    res.cookies.delete('token');
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/pages/cart', '/pages/checkout'],
};
