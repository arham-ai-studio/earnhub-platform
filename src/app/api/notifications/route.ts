import {NextResponse} from 'next/server';import {requireUser} from '@/lib/server';
export async function GET(req:Request){const r:any=await requireUser(req);if(r.error)return r.error;const {data}=await r.admin.from('notifications').select('*').eq('user_id',r.user.id).order('created_at',{ascending:false}).limit(50);return NextResponse.json({notifications:data||[]})}
