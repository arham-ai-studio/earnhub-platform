import {NextResponse} from 'next/server';import {monetagEnabled} from '@/lib/config';
export async function GET(){return NextResponse.json({enabled:monetagEnabled,note:monetagEnabled?'Monetag configured. Only approved incentivized formats may reward users.':'Disabled until Monetag incentivized approval is verified in writing. Clicks are never rewarded.'})}
