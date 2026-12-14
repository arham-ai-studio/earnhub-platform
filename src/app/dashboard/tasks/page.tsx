'use client';
import DashboardShell from '@/components/DashboardShell';import {Card,Title,Btn,TaskIcon} from '@/components/ui';import {videoTasks,userRateRsPerHour,fmtRs} from '@/lib/video';import {useApp,taskTitle} from '@/components/Providers';import SideBanner from '@/components/SideBanner';import CriteriaList from '@/components/CriteriaList';import VideoGuide from '@/components/VideoGuide';import {Card as C2} from '@/components/ui';
export default function Page(){const {t,lang}=useApp();return <DashboardShell kind="user">
<Title title={t('videoTasks')} sub={t('tasksSub')}/>
<div className='grid lg:grid-cols-[1fr_320px] gap-6 items-start'><div className='min-w-0'><div className='grid md:grid-cols-2 xl:grid-cols-3 gap-4'>{videoTasks.map(task=><Card key={task.slug} className='flex flex-col'>
<TaskIcon slug={task.slug}/>
<h3 className='font-extrabold text-xl mt-4'>{taskTitle(lang,task.slug,task.title)}</h3>
<p className='text-neutral-600 mt-2 text-sm flex-1'>{task.description}</p>
<p className='mt-4'><b className='text-green-700'>{t('youGet')} {fmtRs(userRateRsPerHour(task))} {t('perApprovedHour')}</b></p>
<div className='border-t border-neutral-200 mt-4 pt-3 text-sm text-neutral-700'><span className='inline-grid place-items-center w-5 h-5 rounded-full bg-green-600 text-white text-xs font-bold mr-2'>+</span>1080p • original footage</div>
<p className='text-neutral-500 mt-2 text-xs'>{task.requirements}</p>
<LinkBtn slug={task.slug}/>
</Card>)}</div><C2 className='mt-6 bg-white'><CriteriaList compact/></C2><div className='mt-6'><VideoGuide/></div></div><SideBanner/></div></DashboardShell>}
function LinkBtn({slug}:{slug:string}){const {t}=useApp();return <div className='mt-4'><Btn href={`/dashboard/submit?task=${slug}`}>{t('submit')}</Btn></div>}
