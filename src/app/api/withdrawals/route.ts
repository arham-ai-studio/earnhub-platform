import {NextResponse} from 'next/server';import {requireUser,rateLimit,err,audit} from '@/lib/server';import {calculateWithdrawal} from '@/lib/money';import {settings} from '@/lib/config';
export async function GET(req:Request){const r:any=await requireUser(req);if(r.error)return r.error;const {data}=await r.admin.from('withdrawals').select('*').eq('user_id',r.user.id).order('created_at',{ascending:false});return NextResponse.json({withdrawals:data||[]})}
export async function POST(req:Request){
 if(!rateLimit(req,10))return err('Too many requests',429);
 const body=await req.json().catch(()=>({}));const amount=Number(body.amount);
 if(!amount||amount<settings.minWithdrawal)return err(`Minimum withdrawal is Rs. ${settings.minWithdrawal}`);
 if(!settings.methods.includes(body.method))return err('Invalid withdrawal method');
 if(!body.account||String(body.account).length<5)return err('Valid account number required');
 const calc=calculateWithdrawal(amount,settings.withdrawalFeePercent);
 const r:any=await requireUser(req);if(r.error)return r.error;
 const {data,error}=await r.admin.rpc('request_withdrawal',{p_user_id:r.user.id,p_amount:calc.requested,p_fee:calc.fee,p_net:calc.net,p_method:body.method,p_account:String(body.account)});
 if(error)return err(error.message,400);
 await audit(r.admin,r.user.id,'withdrawal.request','withdrawals',data?.id,calc);
 return NextResponse.json({message:'Withdrawal request submitted for admin review.',...calc,withdrawal:data});
}
