import {NextResponse} from 'next/server';import {requireUser,rateLimit,err,isNonEmpty} from '@/lib/server';
export async function POST(req:Request){
 if(!rateLimit(req,10))return err('Too many requests',429);
 const b=await req.json().catch(()=>({}));
 if(!isNonEmpty(b.subject,200)||!isNonEmpty(b.message,3000))return err('Subject and message required');
 const r:any=await requireUser(req);if(r.error)return r.error;
 const {data,error}=await r.admin.from('support_tickets').insert({user_id:r.user.id,subject:b.subject,message:b.message}).select().single();
 if(error)return err(error.message,400);
 return NextResponse.json({message:'Support ticket created.',ticket:data});
}
