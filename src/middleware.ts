import { NextResponse } from 'next/server';
import { NextRequest } from 'next/server';

const UNAUTHENTICATED_PAGES = ['/login', '/signup'];

export async function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();

  const userCookie = req.cookies.get('user');
  const user = JSON.parse(userCookie?.value ?? '{}');
  console.log(user);

  const isConnected = user && Object.keys(user).length > 0;

  if (isConnected && UNAUTHENTICATED_PAGES.includes(url.pathname)) {
    url.pathname = '/';
    return NextResponse.redirect(url);
  }
  if (!isConnected && !UNAUTHENTICATED_PAGES.includes(url.pathname)) {
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/|_proxy/|_auth/|_root/|_static|logo|static|_vercel|[\\w-]+\\.\\w+).*)',
  ],
};
