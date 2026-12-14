import DashboardShell from '@/components/DashboardShell';import {Title,Card} from '@/components/ui';import {VideoSubmitForm} from '@/components/VideoForms';
export default function Page(){return <DashboardShell kind="user"><Title title="Submit Your Video" sub="Send a link to your own original video. You earn 50% of the buyer price in PKR, only for buyer-approved hours."/>
<Card className='mb-6 text-sm text-neutral-700 leading-6 bg-white'><b>Before you submit:</b> 1080p or higher, your own footage, everyone filmed has consented, link must be viewable by reviewers (Drive: anyone with link can view; YouTube: unlisted). Copyrighted or other people&apos;s videos will be rejected.</Card>
<VideoSubmitForm/></DashboardShell>}
