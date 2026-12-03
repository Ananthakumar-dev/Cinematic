import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// define routes that needs auth and no auth
const protectedUserRoutes = ["/dashboard", "/account"];
const authUserRoutes = ["/login", "/signup"];

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const adminToken = request.cookies.get("admin-session")?.value;
    const userToken = request.cookies.get("user-session")?.value;
    
    // validating admin routes.
    if(pathname.startsWith("/admin")) {
        // If already logged in as admin and visiting /admin/login, redirect to admin dashboard
        if (pathname === "/admin/login" && adminToken) {
            return NextResponse.redirect(new URL("/admin/dashboard", request.url));
        }
        // Protect all other /admin routes
        if (pathname !== "/admin/login" && !adminToken) {
            return NextResponse.redirect(new URL("/admin/login", request.url));
        }
        return NextResponse.next();
    }

    // validating user routes
    const isProtectedRoute = protectedUserRoutes.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
    );

    if(isProtectedRoute && !userToken) {
        const loginUrl = new URL("/login", request.url);
        loginUrl.searchParams.set("callbackUrl", pathname);
        return NextResponse.redirect(loginUrl);
    }

    if(authUserRoutes.includes(pathname) && userToken) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    
    return NextResponse.next();
}

// Run middleware on all routes EXCEPT static files, images, and API routes
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};