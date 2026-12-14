'use client';
import Link from 'next/link';import {Logo} from '@/components/ui';import {Toggles,useApp} from '@/components/Providers';
export default function PublicShell({children}:{children:any}){const {t}=useApp();
 return <div className='min-h-screen bg-white text-black flex flex-col'>
 <header className='border-b border-neutral-200 sticky top-0 bg-white/95 backdrop-blur z-20 shadow-[0_1px_12px_rgba(0,0,0,0.04)]'><div className='max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2'>
 <Link href='/'><Logo/></Link>
 <nav className='order-3 w-full md:order-none md:w-auto flex gap-5 md:gap-8 text-base font-medium overflow-x-auto'><Link href='/dashboard/tasks'>{t('videoTasks')}</Link><Link href='/how-it-works'>{t('howItWorks')}</Link><Link href='/faq'>{t('faq')}</Link></nav>
 <div className='flex items-center gap-2'><Toggles/><Link href='/login' className='px-3 py-3 min-h-[44px] inline-flex items-center font-semibold'>{t('login')}</Link><Link href='/register' className='bg-black text-white px-4 sm:px-5 py-3 min-h-[44px] inline-flex items-center rounded-xl font-bold'>{t('getStarted')}</Link></div></div></header>
 <main className='flex-1 w-full'>{children}</main>
 <footer className='bg-black text-white mt-16'><div className='max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-4 gap-8'>
  <div><p className='font-extrabold text-xl'>EarnHub</p><p className='text-neutral-400 text-sm mt-2'>{t('footerText')}</p></div>
  <div><p className='font-bold mb-3'>{t('product')}</p><div className='grid gap-2 text-neutral-300 text-sm'><Link href='/how-it-works'>{t('howItWorks')}</Link><Link href='/dashboard/tasks'>{t('videoTasks')}</Link><Link href='/dashboard/submit'>{t('submitVideo')}</Link></div></div>
  <div><p className='font-bold mb-3'>{t('company')}</p><div className='grid gap-2 text-neutral-300 text-sm'><Link href='/about'>{t('about')}</Link><Link href='/contact'>{t('contact')}</Link><Link href='/faq'>{t('faq')}</Link></div></div>
  <div><p className='font-bold mb-3'>{t('legal')}</p><div className='grid gap-2 text-neutral-300 text-sm'><Link href='/privacy'>{t('privacy')}</Link><Link href='/terms'>{t('terms')}</Link><Link href='/refund'>{t('refund')}</Link></div></div>
 </div><div className='border-t border-neutral-800 text-center text-neutral-400 text-sm py-4'>© {new Date().getFullYear()} EarnHub. {t('footerNote')}</div></footer></div>}
