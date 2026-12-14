import {NextResponse} from 'next/server';
import {createServerClient} from '@supabase/ssr';
import {cookies} from 'next/headers';
export async function GET(req:Request){
 const url=new URL(req.url); const code=url.searchParams.get('code'); const origin=url.origin;
 if(!code) return NextResponse.redirect(origin+'/login?error=google');
 const supaUrl=process.env.NEXT_PUBLIC_SUPABASE_URL, anon=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
 if(!supaUrl||!anon) return NextResponse.redirect(origin+'/login?error=setup-pending');
 const cookieStore=await cookies();
 const sb=createServerClient(supaUrl,anon,{cookies:{getAll:()=>cookieStore.getAll(),setAll:(list)=>{try{list.forEach(({name,value,options})=>cookieStore.set(name,value,options))}catch{}}}});
 const {error}=await sb.auth.exchangeCodeForSession(code);
 if(error) return NextResponse.redirect(origin+'/login?error=google');
 return NextResponse.redirect(origin+'/dashboard');
}
