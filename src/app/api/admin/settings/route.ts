import {NextResponse} from 'next/server';import {requireUser,err,audit} from '@/lib/server';
export async function POST(req:Request){const b=await req.json().catch(()=>({}));const r:any=await requireUser(req);if(r.error)return r.error;if(r.profile?.role!=='admin')return err('Admin only',403);
 const rows=[['withdrawal_fee_percent',b.withdrawalFeePercent],['campaign_commission_percent',b.campaignCommissionPercent],['min_withdrawal_rs',b.minWithdrawal],['referral_reward_rs',b.referralReward]].filter(([,v])=>v!==undefined&&v!=='').map(([key,value])=>({key,value:String(value)}));
 if(!rows.length)return err('No settings provided');
 const {error}=await r.admin.from('admin_settings').upsert(rows,{onConflict:'key'});if(error)return err(error.message,400);
 await audit(r.admin,r.user.id,'settings.update','admin_settings',undefined,Object.fromEntries(rows.map(x=>[x.key,x.value])));
 return NextResponse.json({message:'Settings saved.'})}
