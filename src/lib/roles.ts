export type Role='user'|'advertiser'|'admin';
export const hasRole=(role:string|null|undefined,allowed:Role[])=>!!role&&allowed.includes(role as Role);
export const canAccessAdmin=(r?:string|null)=>hasRole(r,['admin']);
export const canAccessAdvertiser=(r?:string|null)=>hasRole(r,['advertiser','admin']);
export function isValidReferral(referrerId:string,refereeId:string,codeOwnerId:string){
  return !!referrerId&&!!refereeId&&referrerId!==refereeId&&referrerId===codeOwnerId;
}
export function isDuplicateSubmission(existing:{userId:string;campaignId:string;status:string}[],userId:string,campaignId:string){
  return existing.some(s=>s.userId===userId&&s.campaignId===campaignId&&['pending','approved','under_review'].includes(s.status));
}
export function canActivateCampaign(c:{status:string;fundedAmount:number;budget:number}){
  return c.status==='awaiting_funding'&&c.fundedAmount>=c.budget&&c.budget>0;
}
export function generateReferralCode(userId:string){return 'EH'+userId.replace(/-/g,'').slice(0,8).toUpperCase()}
