'use client';
import {useEffect,useState} from 'react';
import {supabaseBrowser} from '@/lib/supabase';
import {videoTasks,userRateRsPerHour,fmtRs} from '@/lib/video';import {useApp,taskTitle} from '@/components/Providers';import {submitCriteria,CRITERIA_VERSION} from '@/lib/criteria';
const input='w-full border border-neutral-300 rounded-xl px-4 py-3.5 bg-white text-base min-h-[52px]';
const btn='bg-black text-white px-5 py-4 rounded-xl font-bold w-full min-h-[56px] text-base disabled:opacity-40 disabled:cursor-not-allowed';
async function authHeaders():Promise<Record<string,string>>{const sb=supabaseBrowser();if(!sb)return{};const {data}=await sb.auth.getSession();const t=data.session?.access_token;return t?{Authorization:'Bearer '+t}:{}}
export function VideoSubmitForm(){const {t,lang}=useApp();
 const [msg,setMsg]=useState('');const [busy,setBusy]=useState(false);const [slug,setSlug]=useState(videoTasks[0].slug);const [checked,setChecked]=useState<Record<string,boolean>>({});const allChecked=submitCriteria.every(c=>checked[c.id]);const checkedCount=submitCriteria.filter(c=>checked[c.id]).length;
 useEffect(()=>{const q=new URLSearchParams(window.location.search).get('task');if(q&&videoTasks.some(t=>t.slug===q))setSlug(q)},[]);
 const task=videoTasks.find(t=>t.slug===slug)||videoTasks[0];
 return <div className='grid lg:grid-cols-[1fr_320px] gap-6 items-start'><form className='grid gap-4 bg-white border border-neutral-200 rounded-2xl p-5 md:p-6' onSubmit={async e=>{e.preventDefault();setBusy(true);const fd=new FormData(e.target as any);const body:any={};fd.forEach((v,k)=>body[k]=v);body.consent=allChecked;body.criteriaConfirmed=allChecked;body.criteriaVersion=CRITERIA_VERSION;body.criteriaChecked=submitCriteria.filter(c=>checked[c.id]).map(c=>c.id);
  const r=await fetch('/api/video-submissions',{method:'POST',headers:{'Content-Type':'application/json',...(await authHeaders())},body:JSON.stringify(body)});
  const d=await r.json().catch(()=>({}));setBusy(false);setMsg(d.error||d.message||'Submitted.');if(r.ok){(e.target as any).reset();setChecked({});}}}>
  <label className='font-semibold'>{t('selectTask')}<select name='taskSlug' value={slug} onChange={e=>setSlug(e.target.value)} className={input}>{videoTasks.map(task=><option key={task.slug} value={task.slug}>{taskTitle(lang,task.slug,task.title)} — {fmtRs(userRateRsPerHour(task))} {t('perApprovedHour')}</option>)}</select></label>
  <label className='font-semibold'>{t('videoLink')}<input name='videoUrl' type='url' required placeholder='https://...' className={input}/></label>
  <div className='grid sm:grid-cols-2 gap-4'>
   <label className='font-semibold'>{t('duration')}<input name='durationMinutes' type='number' min='1' step='0.1' required className={input}/></label>
   <label className='font-semibold'>{t('resolution')}<select name='resolution' className={input}><option>1080p</option><option>1440p</option><option>4K</option></select></label>
  </div>
  <label className='font-semibold'>{t('description')}<textarea name='description' rows={3} placeholder='What activity is in the video?' className={input}/></label>
  <fieldset className='bg-neutral-50 border border-neutral-200 rounded-2xl p-4 md:p-5'>
   <legend className='font-extrabold text-base px-1'>{lang==='ur'?'100% شرائط — سب پر نشان لگائیں':'100% Criteria — tick ALL'} <span className='text-green-700'>({checkedCount}/{submitCriteria.length})</span></legend>
   <p className='text-sm text-neutral-600 mb-3'>{lang==='ur'?'کمائی صرف تب جب شرائط 100% پوری ہوں اور خریدار منظور کرے۔':'Earning only if criteria are 100% met AND a buyer approves/licenses. Payment after approval.'}</p>
   <div className='grid gap-2'>{submitCriteria.map(c=><label key={c.id} className='flex gap-3 items-start bg-white border border-neutral-200 rounded-xl p-3.5 text-sm min-h-[52px] cursor-pointer'><input type='checkbox' checked={!!checked[c.id]} onChange={e=>setChecked(s=>({...s,[c.id]:e.target.checked}))} className='mt-0.5 w-6 h-6 shrink-0 accent-green-600'/><span>{lang==='ur'?c.ur:c.en}</span></label>)}</div>
   {!allChecked&&<p className='text-sm font-semibold text-neutral-600 mt-3'>{lang==='ur'?'جمع کروانے کے لیے تمام شرائط پر نشان لگائیں۔':'Tick every criterion to enable submit.'}</p>}
  </fieldset>
  <button disabled={busy||!allChecked} className={btn}>{busy?'…':t('submitVideo')}</button>
  {msg&&<p className='text-sm border rounded-xl p-3 bg-neutral-50'>{msg}</p>}</form>
  <aside className='bg-neutral-50 border border-neutral-200 rounded-2xl p-5'>
   <h3 className='font-extrabold text-lg'>{t('earningsSummary')}</h3>
   <div className='grid gap-3 mt-4 text-sm'>
    <p className='flex justify-between'><span className='text-neutral-500'>{t('yourShare')}</span><b>50%</b></p>
    <p className='flex justify-between border-t border-neutral-200 pt-3'><span className='text-neutral-500'>{t('youGet')}</span><b className='text-green-700'>{fmtRs(userRateRsPerHour(task))} {t('perApprovedHour')}</b></p>
    <p className='text-neutral-500'>Payment after approval. No rate is confirmed yet; this is an example and income is not guaranteed.</p>
   </div></aside></div>}
export function MySubmissions(){
 const [rows,setRows]=useState<any[]|null>(null);const [msg,setMsg]=useState('');
 useEffect(()=>{(async()=>{const r=await fetch('/api/video-submissions',{headers:await authHeaders()});const d=await r.json().catch(()=>({}));if(!r.ok){setMsg(d.error||'Could not load submissions.');setRows([])}else setRows(d.submissions||[])})()},[]);
 if(rows===null)return <p className='text-neutral-500'>Loading submissions…</p>;
 if(!rows.length)return <div className='bg-neutral-50 border border-neutral-200 rounded-2xl p-5 text-center py-10'><h3 className='font-bold text-lg'>No submissions yet</h3><p className='text-neutral-500 mt-2'>{msg||'Submit your first video from the Submit Video page.'}</p></div>;
 return <div className='grid gap-3'>{rows.map((s:any)=><div key={s.id} className='bg-neutral-50 border border-neutral-200 rounded-2xl p-5'>
  <p className='font-bold'>{s.task_slug}</p><p className='text-sm text-neutral-500 break-all'>{s.video_url}</p>
  <p className='text-sm mt-2'>Status: <b>{s.status}</b> · Duration: {s.duration_minutes} min · Resolution: {s.resolution}</p>
  {s.status==='approved'&&<p className='text-sm text-green-700 mt-1'>Approved hours: {s.approved_hours} · Your 50% share: {fmtRs(Number(s.user_earnings_rs||0))}</p>}
  {s.review_note&&<p className='text-sm mt-1'>Note: {s.review_note}</p>}</div>)}</div>}
export function AdminVideoReview(){
 const [rows,setRows]=useState<any[]|null>(null);const [msg,setMsg]=useState('');
 async function load(){const r=await fetch('/api/admin/video-submissions',{headers:await authHeaders()});const d=await r.json().catch(()=>({}));if(!r.ok){setMsg(d.error||'Could not load.');setRows([])}else setRows(d.submissions||[])}
 useEffect(()=>{load()},[]);
 async function act(id:string,action:string,fd?:FormData){const body:any={id,action};if(fd){body.approvedHours=Number(fd.get('approvedHours'));body.usdPkr=280;body.buyerRateUsdPerHour=Number(fd.get('buyerRateRs'))/280;body.note=fd.get('note')||''}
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
   <label className='text-sm font-semibold'>Buyer rate Rs./hr<input name='buyerRateRs' type='number' step='1' min='1' required placeholder='1120' className={input}/></label>
   <label className='text-sm font-semibold'>Note<input name='note' className={input}/></label>
   <button className='bg-black text-white px-4 py-2 rounded-xl font-semibold'>Approve + credit 50%</button>
   <button type='button' onClick={()=>act(s.id,'reject')} className='border border-red-300 text-red-700 px-4 py-2 rounded-xl font-semibold bg-white'>Reject</button>
  </form>}
  {s.status==='approved'&&<p className='text-sm text-green-700 mt-2'>Approved {s.approved_hours} hours → user 50% share {fmtRs(Number(s.user_earnings_rs||0))}</p>}
 </div>)}</div>}
