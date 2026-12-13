import {NextResponse} from 'next/server';import {requireUser,rateLimit,err,isNonEmpty} from '@/lib/server';
export async function POST(req:Request){
 if(!rateLimit(req,20))return err('Too many requests',429);
 const b=await req.json().catch(()=>({}));
 if(!isNonEmpty(b.campaignId,100)||!isNonEmpty(b.proofText,2000))return err('Campaign and proof required');
 const r:any=await requireUser(req);if(r.error)return r.error;
 const {data:c}=await r.admin.from('campaigns').select('*').eq('id',b.campaignId).eq('status','active').single();
 if(!c)return err('Campaign is not active',400);
 const {data,error}=await r.admin.from('campaign_submissions').insert({campaign_id:b.campaignId,user_id:r.user.id,proof_text:b.proofText,proof_url:b.proofUrl||null,status:'pending'}).select().single();
 if(error)return err(error.code==='23505'?'Duplicate submission blocked. You already submitted this campaign.':error.message,400);
 return NextResponse.json({message:'Proof submitted. Reward is credited only after approval.',submission:data});
}
