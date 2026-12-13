'use client';
import {useState} from 'react';
import {supabaseBrowser} from '@/lib/supabase';
import {calculateWithdrawal,fmtRs} from '@/lib/money';
const input='w-full border border-neutral-300 rounded-xl px-4 py-3 bg-white';
const btn='bg-black text-white px-5 py-3 rounded-xl font-semibold w-full disabled:opacity-50';
export function AuthForm({mode}:{mode:'login'|'register'|'forgot'|'reset'}){
 const [msg,setMsg]=useState('');const [busy,setBusy]=useState(false);
 async function submit(e:any){e.preventDefault();setBusy(true);const f=new FormData(e.target);const email=String(f.get('email')||'');const password=String(f.get('password')||'');const sb=supabaseBrowser();
  if(!sb){setMsg('Demo mode: Supabase env vars are not set yet, so login is disabled. See README setup.');setBusy(false);return}
  try{
   if(mode==='register'){const role=String(f.get('role')||'user');const {error}=await sb.auth.signUp({email,password,options:{emailRedirectTo:location.origin+'/login',data:{full_name:String(f.get('name')||''),requested_role:role==='advertiser'?'advertiser':'user'}}});if(error)throw error;setMsg('Check your email to verify your account, then login.')}
   else if(mode==='forgot'){const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+'/reset-password'});if(error)throw error;setMsg('Password reset email sent if the account exists.')}
   else if(mode==='reset'){const {error}=await sb.auth.updateUser({password});if(error)throw error;setMsg('Password updated. You can now login.')}
   else{const {error}=await sb.auth.signInWithPassword({email,password});if(error)throw error;location.href='/dashboard'}
  }catch(err:any){setMsg(err.message||'Something went wrong')}setBusy(false)}
 return <form onSubmit={submit} className='grid gap-4 max-w-md mx-auto bg-neutral-50 border border-neutral-200 rounded-2xl p-6'>
 {mode==='register'&&<><input name='name' required placeholder='Full name' className={input}/><select name='role' className={input}><option value='user'>I want to earn (User)</option><option value='advertiser'>I want to advertise (Advertiser)</option></select></>}
 {mode!=='reset'&&<input name='email' type='email' required placeholder='Email address' className={input}/>}
 {mode!=='forgot'&&<input name='password' type='password' required minLength={8} placeholder='Password (min 8 characters)' className={input}/>}
 <button disabled={busy} className={btn}>{busy?'Please wait…':mode==='login'?'Login':mode==='register'?'Create account':mode==='forgot'?'Send reset email':'Reset password'}</button>
 {msg&&<p className='text-sm bg-white border border-neutral-200 rounded-xl p-3'>{msg}</p>}</form>}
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
