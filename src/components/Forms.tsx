'use client';
import {useState} from 'react';
import {supabaseBrowser} from '@/lib/supabase';
import {calculateWithdrawal,fmtRs} from '@/lib/money';
const input='w-full border border-neutral-300 rounded-xl px-4 py-3 bg-white';
const btn='bg-black text-white px-5 py-3 rounded-xl font-semibold w-full disabled:opacity-50';
export function AuthForm({mode}:{mode:'login'|'register'|'forgot'|'reset'}){
 const [msg,setMsg]=useState('');const [busy,setBusy]=useState(false);
 async function google(){setBusy(true);const sb=supabaseBrowser();
  if(!sb){setMsg('Google sign-in setup pending: Supabase keys are not connected yet. Please try again soon.');setBusy(false);return}
  const role=new URLSearchParams(location.search).get('role');
  const cb=location.origin+'/auth/callback'+(role==='advertiser'?'?role=advertiser':'');
  const {error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:cb,queryParams:{prompt:'select_account'}}});
  if(error){setMsg(error.message||'Google sign-in could not start.');setBusy(false)}}
 return <div className='grid gap-4 max-w-md mx-auto bg-neutral-50 border border-neutral-200 rounded-2xl p-6'>
 <p className='text-neutral-600 text-sm'>EarnHub uses Google sign-in only. No password to remember.</p>
 <button type='button' onClick={google} disabled={busy} className='bg-white border border-neutral-300 text-black px-5 py-3 rounded-xl font-semibold w-full disabled:opacity-50 flex items-center justify-center gap-3'>
 <svg width='20' height='20' viewBox='0 0 48 48' aria-hidden='true'><path fill='#FFC107' d='M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z'/><path fill='#FF3D00' d='M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z'/><path fill='#4CAF50' d='M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z'/><path fill='#1976D2' d='M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z'/></svg>
 {busy?'Opening Google…':'Continue with Google'}</button>
 {msg&&<p className='text-sm bg-white border border-neutral-200 rounded-xl p-3'>{msg}</p>}</div>}
export function WithdrawForm(){
 const [amount,setAmount]=useState(1000);const [msg,setMsg]=useState('');
 let calc:any=null;try{calc=calculateWithdrawal(amount,9)}catch{}
 return <form className='grid gap-4 max-w-lg' onSubmit={async e=>{e.preventDefault();if(!confirm(`Confirm withdrawal? Requested ${fmtRs(amount)}, fee ${fmtRs(calc.fee)}, you receive ${fmtRs(calc.net)}.`))return;const r=await fetch('/api/withdrawals',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({amount,method:new FormData(e.target as any).get('method'),account:new FormData(e.target as any).get('account')})});const d=await r.json();setMsg(d.error||'Withdrawal request submitted. Admin will review it.') }}>
 <label className='font-semibold'>Amount (Rs.)<input type='number' min={500} value={amount} onChange={e=>setAmount(Number(e.target.value))} className={input}/></label>
 <select name='method' className={input}><option>JazzCash</option><option>Easypaisa</option><option>Bank Transfer</option></select>
 <input name='account' required placeholder='Account number / IBAN' className={input}/>
 {calc&&<div className='bg-neutral-50 border border-neutral-200 rounded-2xl p-5 grid gap-2'><p className='flex justify-between'><span>Requested</span><b>{fmtRs(calc.requested)}</b></p><p className='flex justify-between text-red-600'><span>Fee (9%)</span><b>-{fmtRs(calc.fee)}</b></p><p className='flex justify-between text-lg'><span>You receive</span><b>{fmtRs(calc.net)}</b></p><p className='text-xs text-neutral-500'>Minimum withdrawal Rs. 500 (configurable by admin). Payment is sent only after admin approval and confirmation.</p></div>}
 <button className={btn}>Request Withdrawal</button>{msg&&<p className='text-sm border rounded-xl p-3'>{msg}</p>}</form>}
export function SimpleApiForm({endpoint,fields,button}:{endpoint:string;fields:{name:string;label:string;type?:string;options?:string[]}[];button:string}){
 const [msg,setMsg]=useState('');
 return <form className='grid gap-4 max-w-2xl' onSubmit={async e=>{e.preventDefault();const body:any={};new FormData(e.target as any).forEach((v,k)=>body[k]=v);const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const d=await r.json().catch(()=>({}));setMsg(d.error||d.message||'Submitted successfully.')}}>
 {fields.map(f=>f.options?<label key={f.name} className='font-semibold'>{f.label}<select name={f.name} className={input}>{f.options.map(o=><option key={o}>{o}</option>)}</select></label>:f.type==='textarea'?<label key={f.name} className='font-semibold'>{f.label}<textarea name={f.name} required className={input} rows={4}/></label>:<label key={f.name} className='font-semibold'>{f.label}<input name={f.name} type={f.type||'text'} required className={input}/></label>)}
 <button className={btn}>{button}</button>{msg&&<p className='text-sm border rounded-xl p-3 bg-neutral-50'>{msg}</p>}</form>}
