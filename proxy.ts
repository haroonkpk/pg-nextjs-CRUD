import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { url } from 'inspector';
import { NextResponse } from 'next/server';

const isProtectedRoute = createRouteMatcher([
  '/dash',
  '/account',
]);


export default clerkMiddleware(async (auth, req)=>{

  const authOject = await auth()

  if (!authOject.userId && isProtectedRoute(req)) {
    return NextResponse.redirect(new URL("./login",req.url))
    
  }
    return NextResponse.next()

});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};