import {NextResponse} from 'next/server';import {requireUser,rateLimit,err,isNonEmpty,audit} from '@/lib/server';import {calculateCommission} from '@/lib/money';import {settings,supabaseConfigured} from '@/lib/config';import {sampleCampaigns} from '@/lib/demo';
export async function GET(){if(!supabaseConfigured)return NextResponse.json({demo:true,campaigns:sampleCampaigns});const {supabaseAdmin}=await import('@/lib/supabase');const a=supabaseAdmin();if(!a)return NextResponse.json({campaigns:[]});const {data}=await a.from('campaigns').select('*,advertisers(business_name)').eq('status','active').order('created_at',{ascending:false});return NextResponse.json({campaigns:data||[]})}
export async function POST(req:Request){
 if(!rateLimit(req,20))return err('Too many requests',429);
 const b=await req.json().catch(()=>({}));
 if(!isNonEmpty(b.title,200)||!isNonEmpty(b.description,2000))return err('Title and description required');
 const budget=Number(b.budget),reward=Number(b.rewardPerTask),limit=Number(b.participantLimit);
 if(!(budget>0&&reward>0&&limit>0))return err('Budget, reward and participant limit must be positive');
 if(reward*limit>calculateCommission(budget,settings.campaignCommissionPercent).rewardPool)return err('Reward × participants exceeds budget after commission');
 const r:any=await requireUser(req);if(r.error)return r.error;
 if(!['advertiser','admin'].includes(r.profile?.role))return err('Advertiser role required',403);
 const {data:adv}=await r.admin.from('advertisers').select('id').eq('user_id',r.user.id).single();
 if(!adv)return err('Create advertiser profile first',400);
 const {data,error}=await r.admin.from('campaigns').insert({advertiser_id:adv.id,title:b.title,description:b.description,image_url:b.imageUrl||null,budget,reward_per_task:reward,participant_limit:limit,deadline:b.deadline||null,status:'pending_approval',commission_percent:settings.campaignCommissionPercent}).select().single();
 if(error)return err(error.message,400);
 await audit(r.admin,r.user.id,'campaign.create','campaigns',data.id);
 return NextResponse.json({message:'Campaign submitted for admin approval. Fund it after approval to activate.',campaign:data});
}
