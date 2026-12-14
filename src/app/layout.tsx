import './globals.css';import type {Metadata} from 'next';import Providers from '@/components/Providers';
export const metadata:Metadata={title:'EarnHub — Submit Videos, Earn Per Hour',description:'Submit your own original videos for AI training and earn in PKR per approved hour.'};
const init=`try{var t=localStorage.getItem('earnhub-theme');if(t==='dark')document.documentElement.classList.add('dark');var l=localStorage.getItem('earnhub-lang');if(l==='ur'){document.documentElement.lang='ur';document.documentElement.dir='rtl'}}catch(e){}`;
export default function RootLayout({children}:{children:any}){return <html lang='en' suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:init}}/></head><body><Providers>{children}</Providers></body></html>}
