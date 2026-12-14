import {NextResponse} from 'next/server';import type {NextRequest} from 'next/server';
export function middleware(req:NextRequest){
 const configured=!!process.env.NEXT_PUBLIC_SUPABASE_URL;
 const protectedPath=/^\/(dashboard|admin)/.test(req.nextUrl.pathname)&&req.nextUrl.pathname!=='/dashboard/tasks';
 if(configured&&protectedPath){
   const hasSession=req.cookies.getAll().some(c=>c.name.includes('sb-')&&c.name.includes('auth-token'));
   if(!hasSession) return NextResponse.redirect(new URL('/login',req.url));
 }
 return NextResponse.next();
}
export const config={matcher:['/dashboard/:path*','/admin/:path*']};
