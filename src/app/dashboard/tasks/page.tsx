import DashboardShell from '@/components/DashboardShell';import {Card,Title,Btn,TaskIcon} from '@/components/ui';import {videoTasks,buyerRateRsPerHour,userRateRsPerHour,fmtRs} from '@/lib/video';
export default function Page(){return <DashboardShell kind="user">
<Title title="Video Tasks" sub="Browse available video recording tasks. Submissions are open; no buyer or rate is confirmed yet. If footage is licensed, you receive 50% of the buyer price per approved hour, paid in PKR. Example rates only (approx, at Rs. 280 per dollar), payment can take 30-60 days or longer after licensing."/>
<div className='grid md:grid-cols-2 xl:grid-cols-3 gap-4'>{videoTasks.map(t=><Card key={t.slug} className='flex flex-col'>
<TaskIcon slug={t.slug}/>
<h3 className='font-extrabold text-xl mt-4'>{t.title}</h3>
<p className='text-neutral-600 mt-2 text-sm flex-1'>{t.description}</p>
<p className='mt-4 text-neutral-700'>buyer {fmtRs(buyerRateRsPerHour(t))}/hr • <b>you get {fmtRs(userRateRsPerHour(t))}/hr</b></p>
<div className='border-t border-neutral-200 mt-4 pt-3 text-sm text-neutral-700'><span className='inline-grid place-items-center w-5 h-5 rounded-full bg-green-600 text-white text-xs font-bold mr-2'>+</span>1080p • original footage</div>
<p className='text-neutral-500 mt-2 text-xs'>{t.requirements}</p>
<LinkBtn slug={t.slug}/>
</Card>)}</div></DashboardShell>}
function LinkBtn({slug}:{slug:string}){return <div className='mt-4'><Btn href={`/dashboard/submit?task=${slug}`}>Submit</Btn></div>}
