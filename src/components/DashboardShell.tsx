import Link from 'next/link';
const menus:any={
 user:[['Overview','/dashboard'],['Earn Money','/dashboard/earn'],['Watch Ads','/dashboard/watch-ads'],['Sponsored Tasks','/dashboard/sponsored'],['Daily Tasks','/dashboard/daily'],['Referrals','/dashboard/referrals'],['My Wallet','/dashboard/wallet'],['Withdraw','/dashboard/withdraw'],['Transactions','/dashboard/transactions'],['Profile','/dashboard/profile'],['Support','/dashboard/support']],
 advertiser:[['Overview','/advertiser'],['My Campaigns','/advertiser/campaigns'],['Create Campaign','/advertiser/campaigns/new'],['Submissions','/advertiser/submissions'],['Payments','/advertiser/payments'],['Profile','/advertiser/profile']],
 admin:[['Overview','/admin'],['Users','/admin/users'],['Advertisers','/admin/advertisers'],['Campaigns','/admin/campaigns'],['Tasks','/admin/tasks'],['Submissions','/admin/submissions'],['Withdrawals','/admin/withdrawals'],['Revenue','/admin/revenue'],['Transactions','/admin/transactions'],['Support','/admin/support'],['Settings','/admin/settings'],['Audit Logs','/admin/audit']]};
export default function DashboardShell({kind='user',children}:{kind?:string;children:any}){
 const items=menus[kind];
 return <div className='min-h-screen bg-white text-black md:flex'>
 <aside className='md:w-64 md:min-h-screen border-b md:border-b-0 md:border-r border-neutral-200 p-4 md:sticky md:top-0'>
 <Link href='/' className='font-extrabold text-2xl flex gap-2 items-center'><span className='bg-black text-white rounded-lg px-2 py-1 text-lg'>EH</span>EarnHub</Link>
 <p className='text-xs uppercase tracking-wide text-neutral-500 mt-1 mb-4'>{kind} dashboard</p>
 <nav className='flex md:grid gap-1 overflow-x-auto pb-2 md:pb-0'>{items.map(([l,h]:any)=><Link key={h} href={h} className='whitespace-nowrap px-3 py-2 rounded-lg hover:bg-black hover:text-white font-medium text-sm'>{l}</Link>)}</nav>
 <form action='/api/auth/logout' method='post' className='mt-4 hidden md:block'><button className='text-sm font-semibold border border-neutral-300 rounded-lg px-3 py-2 w-full'>Log out</button></form>
 </aside><main className='flex-1 max-w-6xl mx-auto w-full px-4 py-8'>{children}</main></div>}
