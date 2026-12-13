import {describe,it,expect} from 'vitest';
import {calculateWithdrawal,calculateCommission,walletSummary} from '@/lib/money';
import {isValidReferral,isDuplicateSubmission,canActivateCampaign,canAccessAdmin,canAccessAdvertiser} from '@/lib/roles';

describe('9% withdrawal fee',()=>{
 it('Rs 1000 -> fee 90 -> net 910',()=>{expect(calculateWithdrawal(1000,9)).toEqual({requested:1000,feePercent:9,fee:90,net:910})});
 it('rejects non-positive',()=>{expect(()=>calculateWithdrawal(0)).toThrow()});
 it('configurable fee',()=>{expect(calculateWithdrawal(2000,5).net).toBe(1900)});
});
describe('campaign commission',()=>{
 it('20% default split',()=>{expect(calculateCommission(10000,20)).toEqual({budget:10000,percent:20,commission:2000,rewardPool:8000})});
});
describe('wallet calc',()=>{
 it('summarizes ledger without negative available',()=>{
  const s=walletSummary([{type:'campaign_reward',amount:500},{type:'referral_reward',amount:50},{type:'withdrawal',amount:-200}]);
  expect(s.available).toBe(350);expect(s.totalEarned).toBe(550);expect(s.totalWithdrawn).toBe(200);expect(s.referral).toBe(50);expect(s.campaign).toBe(500);
 });
});
describe('referrals',()=>{
 it('blocks self-referral',()=>{expect(isValidReferral('a','a','a')).toBe(false)});
 it('allows valid referral',()=>{expect(isValidReferral('a','b','a')).toBe(true)});
});
describe('duplicates + activation + roles',()=>{
 it('blocks duplicate active submission',()=>{expect(isDuplicateSubmission([{userId:'u',campaignId:'c',status:'pending'}],'u','c')).toBe(true)});
 it('allows resubmit after rejection',()=>{expect(isDuplicateSubmission([{userId:'u',campaignId:'c',status:'rejected'}],'u','c')).toBe(false)});
 it('never activates unfunded campaign',()=>{expect(canActivateCampaign({status:'awaiting_funding',fundedAmount:100,budget:1000})).toBe(false);expect(canActivateCampaign({status:'awaiting_funding',fundedAmount:1000,budget:1000})).toBe(true)});
 it('role guards',()=>{expect(canAccessAdmin('admin')).toBe(true);expect(canAccessAdmin('user')).toBe(false);expect(canAccessAdvertiser('advertiser')).toBe(true);expect(canAccessAdvertiser('user')).toBe(false)});
});
