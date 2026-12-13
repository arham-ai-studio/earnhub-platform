import {NextResponse} from 'next/server';import {requireUser,err,audit,rateLimit} from '@/lib/server';
export async function POST(req:Request){
 if(!rateLimit(req,30))return err('Too many requests',429);
 const b=await req.json().catch(()=>({}));const r:any=await requireUser(req);if(r.error)return r.error;
 if(r.profile?.role!=='admin')return err('Admin only',403);
 const action=String(b.action||'');
 // Campaign approve/reject
 if(action==='campaign.approve'||action==='campaign.reject'){
   const status=action.endsWith('approve')?'awaiting_funding':'rejected';
   const {error}=await r.admin.from('campaigns').update({status}).eq('id',b.id);if(error)return err(error.message,400);
 }
 else if(action==='submission.approve'){
   const {data,error}=await r.admin.rpc('approve_submission',{p_submission_id:b.id,p_admin_id:r.user.id});if(error)return err(error.message,400);
   await audit(r.admin,r.user.id,action,'campaign_submissions',b.id);return NextResponse.json({message:'Submission approved and reward credited atomically.',data});
 }
 else if(action==='submission.reject'){const {error}=await r.admin.from('campaign_submissions').update({status:'rejected',reviewed_by:r.user.id,reviewed_at:new Date().toISOString()}).eq('id',b.id);if(error)return err(error.message,400)}
 else if(action==='withdrawal.approve'||action==='withdrawal.reject'||action==='withdrawal.complete'){
   if(action==='withdrawal.complete'&&!b.paymentReference)return err('Payment reference required before marking completed');
   const status=action.endsWith('approve')?'approved':action.endsWith('reject')?'rejected':'completed';
   const {data,error}=await r.admin.rpc('process_withdrawal',{p_withdrawal_id:b.id,p_status:status,p_reference:b.paymentReference||null,p_admin_id:r.user.id});if(error)return err(error.message,400);
   await audit(r.admin,r.user.id,action,'withdrawals',b.id);return NextResponse.json({message:'Withdrawal updated.',data});
 }
 else if(action==='user.suspend'){const {error}=await r.admin.from('profiles').update({is_suspended:!!b.suspended}).eq('id',b.id);if(error)return err(error.message,400)}
 else return err('Unknown admin action');
 await audit(r.admin,r.user.id,action,'admin',b.id);
 return NextResponse.json({message:'Admin action completed.'});
}
