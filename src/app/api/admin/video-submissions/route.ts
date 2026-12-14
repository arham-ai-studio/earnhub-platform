import {NextResponse} from 'next/server';import {requireUser,rateLimit,err,audit} from '@/lib/server';
async function admin(req:Request){const r:any=await requireUser(req);if(r.error)return r;if(r.profile?.role!=='admin')return {error:err('Admin only',403)};return r}
export async function GET(req:Request){
 const r:any=await admin(req);if(r.error)return r.error;
 const {data,error}=await r.admin.from('video_submissions').select('*').order('created_at',{ascending:false}).limit(200);
 if(error)return err(/video_submissions|schema cache|does not exist/i.test(error.message)?'Run supabase/migrations/0002_video.sql in Supabase SQL editor first.':error.message,503);
 return NextResponse.json({submissions:data||[]});
}
export async function POST(req:Request){
 if(!rateLimit(req,30))return err('Too many requests',429);
 const b=await req.json().catch(()=>({}));const r:any=await admin(req);if(r.error)return r.error;
 if(b.action==='reject'){
   const {error}=await r.admin.from('video_submissions').update({status:'rejected',reviewed_by:r.user.id,reviewed_at:new Date().toISOString(),review_note:String(b.note||'').slice(0,1000)}).eq('id',b.id).eq('status','pending');
   if(error)return err(error.message,400);
   await audit(r.admin,r.user.id,'video.reject','video_submissions',b.id);
   return NextResponse.json({message:'Submission rejected.'});
 }
 if(b.action==='approve'){
   const hours=Number(b.approvedHours),rate=Number(b.buyerRateUsdPerHour),fx=Number(b.usdPkr||280);
   if(!(hours>0)||!(rate>0)||!(fx>0))return err('Approved hours, buyer rate and USD/PKR must be positive');
   const {data,error}=await r.admin.rpc('approve_video_submission',{p_submission_id:b.id,p_admin_id:r.user.id,p_approved_hours:hours,p_buyer_rate_usd:rate,p_user_share_percent:50,p_usd_pkr:fx,p_note:String(b.note||'').slice(0,1000)});
   if(error)return err(/approve_video_submission|schema cache/i.test(error.message)?'Run supabase/migrations/0002_video.sql in Supabase SQL editor first.':error.message,400);
   await audit(r.admin,r.user.id,'video.approve','video_submissions',b.id,{hours,rate,fx});
   return NextResponse.json({message:'Approved. User wallet credited 50% of buyer price via ledger.',data});
 }
 return err('Unknown action');
}
