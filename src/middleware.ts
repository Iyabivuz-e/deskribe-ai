import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server"
import { NextResponse } from "next/server"

const isPrivateRoute = createRouteMatcher(["/dashboard(.*)"])
const isApiRoute = createRouteMatcher(["/api(.*)"])

export default clerkMiddleware(async (auth, req) => {
  const { pathname } = req.nextUrl;

  // Security headers for all requests
  const response = NextResponse.next();

  // Add security headers
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-XSS-Protection', '1; mode=block');
  response.headers.set('Referrer-Policy', 'origin-when-cross-origin');

  // Protect private routes
  if (isPrivateRoute(req)) {
    await auth.protect();
  }

  // API route protection and logging
  if (isApiRoute(req)) {
    // Add API-specific headers
    response.headers.set('Cache-Control', 'no-store, max-age=0');

    // Log API requests in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`API ${req.method} ${pathname}`);
    }
  }

  return response;
})

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
}