import './globals.css';import type {Metadata} from 'next';
export const metadata:Metadata={title:'EarnHub — Turn Your Time Into Rewards',description:'Complete tasks, explore sponsored opportunities, invite friends, and earn rewards with EarnHub.'};
export default function RootLayout({children}:{children:any}){return <html lang='en'><body>{children}</body></html>}
