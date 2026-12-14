export const supabaseConfigured=!!(process.env.NEXT_PUBLIC_SUPABASE_URL&&process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
export const settings={withdrawalFeePercent:Number(process.env.WITHDRAWAL_FEE_PERCENT||9),userSharePercent:Number(process.env.USER_SHARE_PERCENT||50),minWithdrawal:Number(process.env.MIN_WITHDRAWAL_RS||500),methods:['JazzCash','Easypaisa','Bank Transfer']};
