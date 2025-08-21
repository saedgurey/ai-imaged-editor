// middleware.ts
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

// Define which routes are public (don't require authentication)
const isPublicRoute = createRouteMatcher(['/'])

export default clerkMiddleware(async (auth, req) => {
  const { userId } = await auth()
  const { nextUrl } = req
  const isSignedIn = !!userId

  // If user is signed in and tries to access landing page, redirect to dashboard
  if (isSignedIn && nextUrl.pathname === '/') {
    return NextResponse.redirect(new URL('/dashboard', req.url))
  }

  // If user is not signed in and tries to access protected routes, redirect to landing
  if (!isSignedIn && (nextUrl.pathname.startsWith('/dashboard') || nextUrl.pathname.startsWith('/edit'))) {
    return NextResponse.redirect(new URL('/', req.url))
  }

  // Protect all routes that are not public
  // if (!isPublicRoute(req) && !isSignedIn) {
  //   return NextResponse.redirect(new URL('/', req.url))
  // }

  return NextResponse.next()
})

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
}