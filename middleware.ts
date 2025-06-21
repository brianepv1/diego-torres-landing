// middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// ⚠️ Las variables de entorno en middleware deben ir con NEXT_PUBLIC_
const ENABLE_MAINTENANCE = process.env.NEXT_PUBLIC_MAINTENANCE_MODE === 'true';

export function middleware(request: NextRequest) {
  if (!ENABLE_MAINTENANCE) return NextResponse.next();

  const { pathname } = request.nextUrl;

  if (
    pathname === '/maintenance' ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon.ico') ||
    pathname.startsWith('/api')
  ) {
    return NextResponse.next();
  }

  return NextResponse.redirect(new URL('/maintenance', request.url));
}
