export function round2(n:number){return Math.round((n+Number.EPSILON)*100)/100}
export function calculateWithdrawal(amount:number, feePercent=9){
  if(!Number.isFinite(amount)||amount<=0) throw new Error('Amount must be positive');
  if(feePercent<0||feePercent>100) throw new Error('Invalid fee percent');
  const fee=round2(amount*feePercent/100); const net=round2(amount-fee);
  return {requested:round2(amount),feePercent,fee,net};
}
export function calculateCommission(budget:number, percent=20){
  if(budget<0) throw new Error('Budget cannot be negative');
  const commission=round2(budget*percent/100);
  return {budget:round2(budget),percent,commission,rewardPool:round2(budget-commission)};
}
export function walletSummary(txs:{type:string;amount:number;status?:string}[]){
  let available=0,pending=0,totalEarned=0,totalWithdrawn=0,referral=0,campaign=0;
  for(const t of txs){ if(t.status==='pending'){pending+=Math.abs(t.amount);continue}
    if(t.amount>0){available+=t.amount;totalEarned+=t.amount}
    if(t.type==='withdrawal') totalWithdrawn+=Math.abs(t.amount);
    if(t.type==='referral_reward') referral+=t.amount;
    if(t.type==='campaign_reward') campaign+=t.amount;
    if(t.amount<0&&t.type!=='withdrawal') available+=t.amount;
    if(t.type==='withdrawal') available-=Math.abs(t.amount);
  }
  return {available:round2(Math.max(0,available)),pending:round2(pending),totalEarned:round2(totalEarned),totalWithdrawn:round2(totalWithdrawn),referral:round2(referral),campaign:round2(campaign)};
}
export const fmtRs=(n:number)=>'Rs. '+n.toLocaleString('en-PK',{maximumFractionDigits:2});
