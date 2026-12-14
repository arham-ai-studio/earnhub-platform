'use client';
import DashboardShell from '@/components/DashboardShell';import {Title,Card} from '@/components/ui';import {VideoSubmitForm} from '@/components/VideoForms';import {useApp} from '@/components/Providers';import VideoGuide from '@/components/VideoGuide';
export default function Page(){const {t}=useApp();return <DashboardShell kind="user"><Title title={t('submitYourVideo')} sub={t('submitSub')}/>
<Card className='mb-6 text-sm text-neutral-700 leading-6 bg-white'><b>Before you submit:</b> 1080p or higher, your own footage, everyone filmed has consented, link must be viewable by reviewers (Drive: anyone with link can view; YouTube: unlisted). Copyrighted or other people&apos;s videos will be rejected.</Card>
<div className='mb-6'><VideoGuide/></div><VideoSubmitForm/></DashboardShell>}
