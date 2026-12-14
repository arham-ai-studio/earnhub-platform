import PublicShell from '@/components/PublicShell';import {Card,Btn} from '@/components/ui';import {faqs} from '@/lib/demo';import {videoTasks,userRateUsdPerHour,estimateRs} from '@/lib/video';
export default function Home(){return <PublicShell>
<section className='max-w-7xl mx-auto px-4 pt-16 pb-12 text-center'>
<span className='border border-neutral-300 rounded-full px-4 py-1 text-sm'>Video submissions open — buyer licensing in progress</span>
<h1 className='text-5xl md:text-7xl font-extrabold mt-6'>Submit Videos, Earn Per Hour</h1>
<p className='text-lg text-neutral-600 max-w-2xl mx-auto mt-5'>Film your real everyday activities and submit your own original videos. If and when your footage is licensed by an AI training buyer, you receive 50% of the buyer price per approved hour.</p>
<div className='flex justify-center gap-3 mt-8'><Btn href='/register'>Get Started</Btn><Btn href='/dashboard/tasks' outline>See Video Tasks</Btn></div>
<p className='text-sm text-neutral-500 mt-4'>Honest status: no buyer or rate is confirmed yet. Examples only: if a buyer pays $4 per approved hour, you receive $2; if $10, you receive $5.</p></section>
<section className='max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-4'>{videoTasks.slice(0,3).map(t=><Card key={t.slug}><h3 className='font-bold text-xl'>{t.title}</h3><p className='text-neutral-600 mt-2 text-sm'>{t.description}</p><p className='mt-3 font-semibold'>Buyer example ${t.buyerRateUsdPerHour}/approved hour</p><p className='text-green-700 font-bold'>You receive ${userRateUsdPerHour(t.buyerRateUsdPerHour)}/approved hour <span className='text-neutral-500 font-normal'>(approx Rs. {estimateRs(userRateUsdPerHour(t.buyerRateUsdPerHour)).toLocaleString()}, estimate)</span></p></Card>)}</section>
<section className='bg-neutral-50 border-y border-neutral-200 mt-16 py-14'><div className='max-w-7xl mx-auto px-4'><h2 className='text-3xl font-extrabold text-center'>How It Works</h2>
<div className='grid md:grid-cols-4 gap-4 mt-8'>{[['01','Create Account','Continue with Google — no password needed.'],['02','Pick a Video Task','Choose a target category: chores, cooking, trade work, everyday footage.'],['03','Submit Your Video','Upload your video to Drive/YouTube (unlisted) and send us the link with your consent.'],['04','Buyer Approves, You Earn','If a buyer licenses your footage, you get 50% of the buyer price per approved hour, credited to your wallet. No buyer is guaranteed yet.']].map(([n,t,d])=><Card key={n} className='bg-white'><span className='bg-black text-white rounded-full px-3 py-1 font-bold'>{n}</span><h3 className='font-bold text-xl mt-4'>{t}</h3><p className='text-neutral-600 mt-2'>{d}</p></Card>)}</div>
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
<div><h2 className='text-2xl font-extrabold mb-4'>Frequently Asked Questions</h2><div className='grid gap-3'>{faqs.map(([q,a])=><Card key={q}><h3 className='font-bold'>{q}</h3><p className='text-neutral-600 text-sm mt-1'>{a}</p></Card>)}</div></div></section>
</PublicShell>}
