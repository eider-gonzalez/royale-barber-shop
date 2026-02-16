import {NextRequest, NextResponse} from 'next/server';

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Rutas protegidas que requieren autenticación
  if (pathname.startsWith('/admin')) {
    const isAuthenticated = req.cookies.get('admin_auth')?.value === 'true';
    
    if (!isAuthenticated) {
      const url = new URL('/login', req.url);
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
