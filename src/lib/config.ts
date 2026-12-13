export const supabaseConfigured=!!(process.env.NEXT_PUBLIC_SUPABASE_URL&&process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
export const monetagEnabled=process.env.NEXT_PUBLIC_MONETAG_ENABLED==='true'&&!!process.env.NEXT_PUBLIC_MONETAG_ZONE_ID;
export const settings={withdrawalFeePercent:Number(process.env.WITHDRAWAL_FEE_PERCENT||9),campaignCommissionPercent:Number(process.env.CAMPAIGN_COMMISSION_PERCENT||20),minWithdrawal:Number(process.env.MIN_WITHDRAWAL_RS||500),methods:['JazzCash','Easypaisa','Bank Transfer']};
