import Link from 'next/link';
export default function PublicShell({children}:{children:any}){
 return <div className='min-h-screen bg-white text-black flex flex-col'>
 <header className='border-b border-neutral-200 sticky top-0 bg-white z-20'><div className='max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4'>
 <Link href='/' className='font-extrabold text-2xl flex items-center gap-2'><span className='bg-black text-white rounded-lg px-2 py-1 text-lg'>EH</span>EarnHub</Link>
 <nav className='hidden md:flex gap-6 text-sm font-medium'><Link href='/'>Home</Link><Link href='/how-it-works'>How It Works</Link><Link href='/marketplace'>Marketplace</Link><Link href='/advertise'>Advertise With Us</Link><Link href='/faq'>FAQ</Link></nav>
 <div className='flex gap-2'><Link href='/login' className='px-4 py-2 font-semibold'>Login</Link><Link href='/register' className='bg-black text-white px-4 py-2 rounded-xl font-semibold'>Register</Link></div></div></header>
 <main className='flex-1 w-full'>{children}</main>
 <footer className='bg-black text-white mt-16'><div className='max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-4 gap-8'>
 <div><p className='font-extrabold text-xl'>EarnHub</p><p className='text-neutral-400 text-sm mt-2'>Turn your time into rewards with funded tasks and sponsored opportunities.</p></div>
 <div><p className='font-bold mb-3'>Product</p><div className='grid gap-2 text-neutral-300 text-sm'><Link href='/how-it-works'>How It Works</Link><Link href='/marketplace'>Marketplace</Link><Link href='/advertise'>Advertise</Link></div></div>
 <div><p className='font-bold mb-3'>Company</p><div className='grid gap-2 text-neutral-300 text-sm'><Link href='/about'>About Us</Link><Link href='/contact'>Contact Us</Link><Link href='/faq'>FAQ</Link></div></div>
 <div><p className='font-bold mb-3'>Legal</p><div className='grid gap-2 text-neutral-300 text-sm'><Link href='/privacy'>Privacy Policy</Link><Link href='/terms'>Terms & Conditions</Link><Link href='/refund'>Refund Policy</Link></div></div>
 </div><div className='border-t border-neutral-800 text-center text-neutral-400 text-sm py-4'>© {new Date().getFullYear()} EarnHub. Rewards only from approved, funded campaigns.</div></footer></div>}
