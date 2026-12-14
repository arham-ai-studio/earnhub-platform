'use client';
import Link from 'next/link';import {usePathname} from 'next/navigation';import {Logo} from '@/components/ui';import {Toggles,useApp} from '@/components/Providers';
const menus:any={
 user:[['Overview','/dashboard'],['Video Tasks','/dashboard/tasks'],['Submit Video','/dashboard/submit'],['My Submissions','/dashboard/submissions'],['Wallet','/dashboard/wallet'],['Withdraw','/dashboard/withdraw'],['Transactions','/dashboard/transactions'],['Profile','/dashboard/profile'],['Support','/dashboard/support']],
 admin:[['Overview','/admin'],['Users','/admin/users'],['Video Submissions','/admin/submissions'],['Withdrawals','/admin/withdrawals'],['Revenue','/admin/revenue'],['Transactions','/admin/transactions'],['Support','/admin/support'],['Settings','/admin/settings'],['Audit Logs','/admin/audit']]};
export default function DashboardShell({kind='user',children}:{kind?:string;children:any}){
 const items=menus[kind]||menus.user;const path=usePathname();const {t,lang}=useApp();const label=(l:string)=>lang==='ur'?({Overview:t('overview'),'Video Tasks':t('videoTasks'),'Submit Video':t('submitVideo'),'My Submissions':t('mySubmissions'),Wallet:t('wallet'),Withdraw:t('withdraw'),Transactions:t('transactions'),Profile:t('profile'),Support:t('support')} as any)[l]||l:l;
 return <div className='min-h-screen bg-white text-black'>
 <header className='border-b border-neutral-200 sticky top-0 bg-white z-20'><div className='max-w-[1400px] mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2'>
  <Link href='/'><Logo/></Link>
  <div className='flex items-center gap-3 text-sm'><Toggles/><span className='hidden sm:block text-neutral-600'>{t('balance')}: <b className='text-black'>Rs. 0</b></span><span className='bg-green-600 text-white font-bold rounded-full w-10 h-10 grid place-items-center'>EH</span></div>
 </div></header>
 <div className='max-w-[1400px] mx-auto md:flex'>
 <aside className='md:w-64 shrink-0 border-b md:border-b-0 md:border-r border-neutral-200 p-4 md:min-h-[calc(100vh-65px)] md:sticky md:top-[65px]'>
  <p className='text-xs uppercase tracking-wide text-neutral-500 mb-3 hidden md:block'>{kind} dashboard</p>
  <nav className='flex md:grid gap-1 overflow-x-auto pb-2 md:pb-0'>{items.map(([l,h]:any)=>{
   const active=path===h;
   return <Link key={h} href={h} className={`whitespace-nowrap px-4 py-3 min-h-[48px] inline-flex items-center rounded-lg font-medium ${active?'bg-green-100 text-black font-bold border-l-4 border-green-600':'hover:bg-neutral-100 text-neutral-700'}`}>{label(l)}</Link>})}</nav>
  <form action='/api/auth/logout' method='post' className='mt-3 md:mt-6'><button className='text-sm font-semibold border border-neutral-300 rounded-lg px-3 py-3 min-h-[48px] w-full hover:bg-neutral-50'>{t('logout')}</button></form>
 </aside><main className='flex-1 min-w-0 px-4 md:px-8 py-6 md:py-8'>{children}</main></div></div>}
