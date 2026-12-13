import {NextResponse} from 'next/server';
import {supabaseAdmin} from './supabase';
const hits=new Map<string,{n:number;reset:number}>();
export function rateLimit(req:Request,limit=30,windowMs=60000){
  const ip=req.headers.get('x-forwarded-for')||'local'; const now=Date.now();
  const cur=hits.get(ip); if(!cur||cur.reset<now){hits.set(ip,{n:1,reset:now+windowMs});return true}
  cur.n++; return cur.n<=limit;
}
export const err=(m:string,s=400)=>NextResponse.json({error:m},{status:s});
export async function requireUser(req:Request){
  const admin=supabaseAdmin(); if(!admin) return {error:err('Demo mode: Supabase is not configured yet. Add env vars to enable live data.',503)};
  const token=(req.headers.get('authorization')||'').replace('Bearer ','');
  if(!token) return {error:err('Unauthorized',401)};
  const {data,error}=await admin.auth.getUser(token);
  if(error||!data.user) return {error:err('Unauthorized',401)};
  const {data:profile}=await admin.from('profiles').select('*').eq('id',data.user.id).single();
  if(profile?.is_suspended) return {error:err('Account suspended',403)};
  return {admin,user:data.user,profile};
}
export async function audit(admin:any,actorId:string,action:string,entity:string,entityId?:string,meta:any={}){
  try{await admin.from('audit_logs').insert({actor_id:actorId,action,entity,entity_id:entityId||null,metadata:meta})}catch{}
}
export const isNonEmpty=(v:any,max=500)=>typeof v==='string'&&v.trim().length>0&&v.length<=max;
