import {NextResponse} from 'next/server';
export async function POST(req:Request){const res=NextResponse.redirect(new URL('/login',req.url));res.cookies.getAll().forEach(c=>{if(c.name.includes('sb-'))res.cookies.delete(c.name)});return res}
