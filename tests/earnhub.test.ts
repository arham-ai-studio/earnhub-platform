import {describe,it,expect} from 'vitest';
import {calculateWithdrawal,calculateVideoShare,walletSummary} from '@/lib/money';
import {canAccessAdmin} from '@/lib/roles';
import {videoTasks,userRateUsdPerHour} from '@/lib/video';

describe('9% withdrawal fee',()=>{
 it('Rs 1000 -> fee 90 -> net 910',()=>{expect(calculateWithdrawal(1000,9)).toEqual({requested:1000,feePercent:9,fee:90,net:910})});
 it('rejects non-positive',()=>{expect(()=>calculateWithdrawal(0)).toThrow()});
});
describe('video 50% share',()=>{
 it('buyer $4/hr -> user $2/hr',()=>{expect(userRateUsdPerHour(4)).toBe(2)});
 it('buyer $10/hr -> user $5/hr',()=>{expect(userRateUsdPerHour(10)).toBe(5)});
 it('10 approved hours at $4 = $20 user share',()=>{const s=calculateVideoShare(10,4,50,280);expect(s.buyerTotalUsd).toBe(40);expect(s.userUsd).toBe(20);expect(s.userRs).toBe(5600)});
 it('rejects zero hours',()=>{expect(()=>calculateVideoShare(0,4)).toThrow()});
 it('tasks seeded with buyer rates',()=>{expect(videoTasks.length).toBeGreaterThanOrEqual(5);expect(videoTasks.every(t=>t.buyerRateUsdPerHour>0)).toBe(true)});
});
describe('wallet calc',()=>{
 it('summarizes video earnings without negative available',()=>{
  const s=walletSummary([{type:'video_reward',amount:5600},{type:'withdrawal',amount:-1000}]);
  expect(s.available).toBe(4600);expect(s.video).toBe(5600);expect(s.totalWithdrawn).toBe(1000);
 });
});
describe('roles',()=>{
 it('admin guard',()=>{expect(canAccessAdmin('admin')).toBe(true);expect(canAccessAdmin('user')).toBe(false)});
});
import {submitCriteria} from '@/lib/criteria';
describe('100% submit criteria',()=>{
 it('has 8 mandatory criteria incl earning condition',()=>{expect(submitCriteria.length).toBe(8);expect(submitCriteria.map(c=>c.id)).toContain('earning');expect(submitCriteria.every(c=>c.en&&c.ur)).toBe(true)});
});
