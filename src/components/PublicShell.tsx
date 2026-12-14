import Link from 'next/link';import {Logo} from '@/components/ui';
export default function PublicShell({children}:{children:any}){
 return <div className='min-h-screen bg-white text-black flex flex-col'>
 <header className='border-b border-neutral-200 sticky top-0 bg-white/95 backdrop-blur z-20 shadow-[0_1px_12px_rgba(0,0,0,0.04)]'><div className='max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4'>
 <Link href='/'><Logo/></Link>
 <nav className='hidden md:flex gap-8 text-base font-medium'><Link href='/dashboard/tasks'>Video Tasks</Link><Link href='/how-it-works'>How It Works</Link><Link href='/faq'>FAQ</Link></nav>
 <div className='flex items-center gap-3'><Link href='/login' className='px-3 py-2 font-semibold'>Login</Link><Link href='/register' className='bg-black text-white px-5 py-3 rounded-xl font-bold'>Get Started</Link></div></div></header>
 <main className='flex-1 w-full'>{children}</main>
 <footer className='bg-black text-white mt-16'><div className='max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-4 gap-8'>
  <div><p className='font-extrabold text-xl'>EarnHub</p><p className='text-neutral-400 text-sm mt-2'>Submit your own videos for AI training and earn in PKR per approved hour.</p></div>
  <div><p className='font-bold mb-3'>Product</p><div className='grid gap-2 text-neutral-300 text-sm'><Link href='/how-it-works'>How It Works</Link><Link href='/dashboard/tasks'>Video Tasks</Link><Link href='/dashboard/submit'>Submit Video</Link></div></div>
  <div><p className='font-bold mb-3'>Company</p><div className='grid gap-2 text-neutral-300 text-sm'><Link href='/about'>About Us</Link><Link href='/contact'>Contact Us</Link><Link href='/faq'>FAQ</Link></div></div>
  <div><p className='font-bold mb-3'>Legal</p><div className='grid gap-2 text-neutral-300 text-sm'><Link href='/privacy'>Privacy Policy</Link><Link href='/terms'>Terms &amp; Conditions</Link><Link href='/refund'>Refund Policy</Link></div></div>
 </div><div className='border-t border-neutral-800 text-center text-neutral-400 text-sm py-4'>© {new Date().getFullYear()} EarnHub. Paid in PKR only for buyer-approved hours. No guaranteed income.</div></footer></div>}
