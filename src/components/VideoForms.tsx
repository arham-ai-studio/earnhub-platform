'use client';
import {useEffect,useState} from 'react';
import {supabaseBrowser} from '@/lib/supabase';
import {videoTasks,userRateUsdPerHour} from '@/lib/video';
const input='w-full border border-neutral-300 rounded-xl px-4 py-3 bg-white';
const btn='bg-black text-white px-5 py-3 rounded-xl font-semibold w-full disabled:opacity-50';
async function authHeaders():Promise<Record<string,string>>{const sb=supabaseBrowser();if(!sb)return{};const {data}=await sb.auth.getSession();const t=data.session?.access_token;return t?{Authorization:'Bearer '+t}:{}}
export function VideoSubmitForm(){
 const [msg,setMsg]=useState('');const [busy,setBusy]=useState(false);
 return <form className='grid gap-4 max-w-2xl' onSubmit={async e=>{e.preventDefault();setBusy(true);const fd=new FormData(e.target as any);const body:any={};fd.forEach((v,k)=>body[k]=v);body.consent=fd.get('consent')==='on';
  const r=await fetch('/api/video-submissions',{method:'POST',headers:{'Content-Type':'application/json',...(await authHeaders())},body:JSON.stringify(body)});
  const d=await r.json().catch(()=>({}));setBusy(false);setMsg(d.error||d.message||'Submitted.');if(r.ok)(e.target as any).reset();}}>
  <label className='font-semibold'>Video task<select name='taskSlug' className={input}>{videoTasks.map(t=><option key={t.slug} value={t.slug}>{t.title} — you receive ${userRateUsdPerHour(t.buyerRateUsdPerHour)}/approved hour (example)</option>)}</select></label>
  <label className='font-semibold'>Video link (Google Drive / YouTube unlisted / Dropbox)<input name='videoUrl' type='url' required placeholder='https://...' className={input}/></label>
  <div className='grid sm:grid-cols-2 gap-4'>
   <label className='font-semibold'>Duration (minutes)<input name='durationMinutes' type='number' min='1' step='0.1' required className={input}/></label>
   <label className='font-semibold'>Resolution<select name='resolution' className={input}><option>1080p</option><option>1440p</option><option>4K</option><option>720p (may be rejected)</option></select></label>
  </div>
  <label className='font-semibold'>Description<textarea name='description' rows={3} placeholder='What activity is in the video?' className={input}/></label>
  <label className='flex gap-3 items-start bg-neutral-50 border border-neutral-200 rounded-xl p-4 text-sm'><input name='consent' type='checkbox' required className='mt-1'/><span>I confirm this is my own original footage (or I have written permission and rights to license it), everyone filmed has consented, and I grant EarnHub a license to submit this footage to AI training buyers for AI training use. I understand I am paid 50% of the buyer price only for buyer-approved hours, payment can take 30–60 days or longer, and income is not guaranteed.</span></label>
  <button disabled={busy} className={btn}>{busy?'Submitting…':'Submit Video'}</button>
  {msg&&<p className='text-sm border rounded-xl p-3 bg-neutral-50'>{msg}</p>}</form>}
export function MySubmissions(){
 const [rows,setRows]=useState<any[]|null>(null);const [msg,setMsg]=useState('');
 useEffect(()=>{(async()=>{const r=await fetch('/api/video-submissions',{headers:await authHeaders()});const d=await r.json().catch(()=>({}));if(!r.ok){setMsg(d.error||'Could not load submissions.');setRows([])}else setRows(d.submissions||[])})()},[]);
 if(rows===null)return <p className='text-neutral-500'>Loading submissions…</p>;
 if(!rows.length)return <div className='bg-neutral-50 border border-neutral-200 rounded-2xl p-5 text-center py-10'><h3 className='font-bold text-lg'>No submissions yet</h3><p className='text-neutral-500 mt-2'>{msg||'Submit your first video from the Submit Video page.'}</p></div>;
 return <div className='grid gap-3'>{rows.map((s:any)=><div key={s.id} className='bg-neutral-50 border border-neutral-200 rounded-2xl p-5'>
  <p className='font-bold'>{s.task_slug}</p><p className='text-sm text-neutral-500 break-all'>{s.video_url}</p>
  <p className='text-sm mt-2'>Status: <b>{s.status}</b> · Duration: {s.duration_minutes} min · Resolution: {s.resolution}</p>
  {s.status==='approved'&&<p className='text-sm text-green-700 mt-1'>Approved hours: {s.approved_hours} · Buyer rate: ${s.buyer_rate_usd_per_hour}/hr · Your 50% share: ${s.user_earnings_usd} (Rs. {Number(s.user_earnings_rs||0).toLocaleString()})</p>}
  {s.review_note&&<p className='text-sm mt-1'>Note: {s.review_note}</p>}</div>)}</div>}
export function AdminVideoReview(){
 const [rows,setRows]=useState<any[]|null>(null);const [msg,setMsg]=useState('');
 async function load(){const r=await fetch('/api/admin/video-submissions',{headers:await authHeaders()});const d=await r.json().catch(()=>({}));if(!r.ok){setMsg(d.error||'Could not load.');setRows([])}else setRows(d.submissions||[])}
 useEffect(()=>{load()},[]);
 async function act(id:string,action:string,fd?:FormData){const body:any={id,action};if(fd){body.approvedHours=Number(fd.get('approvedHours'));body.buyerRateUsdPerHour=Number(fd.get('buyerRate'));body.usdPkr=Number(fd.get('usdPkr')||280);body.note=fd.get('note')||''}
  const r=await fetch('/api/admin/video-submissions',{method:'POST',headers:{'Content-Type':'application/json',...(await authHeaders())},body:JSON.stringify(body)});const d=await r.json().catch(()=>({}));setMsg(d.error||d.message||'Done.');load();}
 if(rows===null)return <p className='text-neutral-500'>Loading submissions…</p>;
 return <div className='grid gap-3'>{msg&&<p className='text-sm border rounded-xl p-3 bg-neutral-50'>{msg}</p>}
 {!rows.length&&<p className='text-neutral-500'>No video submissions yet.</p>}
 {rows.map((s:any)=><div key={s.id} className='bg-neutral-50 border border-neutral-200 rounded-2xl p-5'>
  <p className='font-bold'>{s.task_slug} — {s.status}</p><p className='text-sm break-all'><a className='underline' href={s.video_url} target='_blank' rel='noreferrer'>{s.video_url}</a></p>
  <p className='text-sm text-neutral-500 mt-1'>User {s.user_id} · {s.duration_minutes} min · {s.resolution} · consent: {String(s.consent)}</p>
  {s.description&&<p className='text-sm mt-1'>{s.description}</p>}
  {s.status==='pending'&&<form className='grid sm:grid-cols-4 gap-3 mt-4' onSubmit={e=>{e.preventDefault();act(s.id,'approve',new FormData(e.target as any))}}>
   <label className='text-sm font-semibold'>Approved hours<input name='approvedHours' type='number' step='0.01' min='0.01' required className={input}/></label>
   <label className='text-sm font-semibold'>Buyer rate $/hr<input name='buyerRate' type='number' step='0.01' min='0.01' required className={input}/></label>
   <label className='text-sm font-semibold'>USD→PKR<input name='usdPkr' type='number' step='0.01' defaultValue='280' className={input}/></label>
   <label className='text-sm font-semibold'>Note<input name='note' className={input}/></label>
   <button className='bg-black text-white px-4 py-2 rounded-xl font-semibold'>Approve + credit 50%</button>
   <button type='button' onClick={()=>act(s.id,'reject')} className='border border-red-300 text-red-700 px-4 py-2 rounded-xl font-semibold bg-white'>Reject</button>
  </form>}
  {s.status==='approved'&&<p className='text-sm text-green-700 mt-2'>Approved {s.approved_hours}h × ${s.buyer_rate_usd_per_hour} → user 50% ${s.user_earnings_usd} / Rs. {Number(s.user_earnings_rs||0).toLocaleString()}</p>}
 </div>)}</div>}
