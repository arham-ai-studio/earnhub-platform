import PublicShell from '@/components/PublicShell';import {Card,Btn,TaskIcon} from '@/components/ui';import {faqs} from '@/lib/demo';import {videoTasks,buyerRateRsPerHour,userRateRsPerHour,fmtRs} from '@/lib/video';
export default function Home(){return <PublicShell>
<section className='bg-neutral-50 border-b border-neutral-100'><div className='max-w-7xl mx-auto px-4 py-14 md:py-20 grid lg:grid-cols-2 gap-10 items-center'>
<div>
<h1 className='text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.05]'>Submit Videos, Earn Per Hour.</h1>
<p className='text-lg md:text-xl text-neutral-600 max-w-xl mt-5'>Upload your original everyday videos. When a buyer licenses your footage, you get 50% of the price per approved hour — paid in PKR.</p>
<div className='flex flex-wrap gap-3 mt-8'><Btn href='/register' green>Start Earning</Btn><Btn href='/dashboard/tasks' outline>See Video Tasks</Btn></div>
<p className='text-sm text-neutral-500 mt-5'>Honest status: no buyer or rate is confirmed yet. Examples only (approx, at Rs. 280 per dollar): buyer {fmtRs(1120)}/approved hour, you receive {fmtRs(560)}; buyer {fmtRs(2800)}, you receive {fmtRs(1400)}.</p>
</div>
<Card className='bg-white p-6 md:p-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.08)]'>
<div className='flex items-center justify-between'><h2 className='text-2xl font-bold'>Upload Progress</h2><span className='bg-green-100 text-green-800 text-sm font-semibold px-3 py-1 rounded-full'>Processing</span></div>
<div className='bg-neutral-50 border border-neutral-100 rounded-2xl p-4 mt-5'>
<p className='font-medium flex items-center gap-2'><span className='text-green-700'>▶</span> uploading_cooking.mp4</p>
<div className='flex items-center gap-3 mt-3'><div className='h-2 flex-1 bg-neutral-200 rounded-full overflow-hidden'><div className='h-full w-[72%] bg-green-600 rounded-full'/></div><span className='text-green-700 font-semibold'>72%</span></div>
</div>
<div className='grid grid-cols-3 gap-3 mt-6 text-left'>
<div className='bg-neutral-50 rounded-2xl p-3'><p className='text-xs md:text-sm text-neutral-500'>Approved hours</p><p className='text-2xl md:text-3xl font-extrabold mt-1'>12.5</p></div>
<div className='p-3'><p className='text-xs md:text-sm text-neutral-500'>Your share</p><p className='text-2xl md:text-3xl font-extrabold mt-1'>50%</p></div>
<div className='p-3'><p className='text-xs md:text-sm text-neutral-500'>Earnings example</p><p className='text-2xl md:text-3xl font-extrabold mt-1'>{fmtRs(7000)}</p><p className='text-green-700 text-sm font-medium'>+{fmtRs(560)} pending</p></div>
</div>
<p className='text-xs text-neutral-400 mt-4'>Design example only — not real earnings.</p>
</Card>
</div></section>
<section className='max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-4'>{videoTasks.slice(0,3).map(t=><Card key={t.slug} className='text-center py-8'>
<div className='flex justify-center'><TaskIcon slug={t.slug}/></div>
<h3 className='font-bold text-2xl mt-4'>{t.title}</h3><p className='text-neutral-600 mt-2 text-sm'>{t.description}</p>
<p className='mt-4 text-neutral-600'>Buyer example {fmtRs(buyerRateRsPerHour(t))}/hr</p>
<p className='text-green-700 font-extrabold text-xl'>You get {fmtRs(userRateRsPerHour(t))}/approved hour</p>
</Card>)}</section>
<section className='bg-neutral-50 border-y border-neutral-200 py-14'><div className='max-w-7xl mx-auto px-4'><h2 className='text-3xl font-extrabold text-center'>How It Works</h2>
<div className='grid md:grid-cols-4 gap-4 mt-8'>{[['01','Create Account','Continue with Google — no password needed.'],['02','Pick a Video Task','Choose a target category: chores, cooking, trade work, everyday footage.'],['03','Submit Your Video','Upload your video to Drive/YouTube (unlisted) and send us the link with your consent.'],['04','Buyer Approves, You Earn','If a buyer licenses your footage, you get 50% of the buyer price per approved hour in PKR, credited to your wallet. No buyer is guaranteed yet.']].map(([n,t,d])=><Card key={n} className='bg-white'><span className='bg-black text-white rounded-full px-3 py-1 font-bold'>{n}</span><h3 className='font-bold text-xl mt-4'>{t}</h3><p className='text-neutral-600 mt-2'>{d}</p></Card>)}</div>
<p className='text-center text-neutral-600 mt-6'>Payment comes only after buyer approval and payment to us. This can take 30–60 days or longer. Rejected or unused footage earns nothing.</p></div></section>
<section className='max-w-7xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-8'>
<div><h2 className='text-3xl font-extrabold'>Video Requirements</h2><ul className='mt-4 grid gap-2 text-neutral-700 list-disc pl-5'>
<li>Your own original footage only — you must own the rights.</li>
<li>1080p or higher, steady camera, real activity, no acting.</li>
<li>Written consent/license from you to submit the footage to AI training buyers.</li>
<li>No copyrighted or downloaded videos.</li>
<li>No other people&apos;s videos, and no filming other people without their permission.</li>
<li>No unsafe, illegal or staged-dangerous activity.</li></ul>
<div className='mt-6'><Btn href='/dashboard/submit'>Submit a Video</Btn></div></div>
<div><h2 className='text-2xl font-extrabold mb-4'>Frequently Asked Questions</h2><div className='grid gap-3'>{faqs.map(([q,a])=><Card key={q} className='bg-white'><h3 className='font-bold'>{q}</h3><p className='text-neutral-600 text-sm mt-1'>{a}</p></Card>)}</div></div></section>
</PublicShell>}
