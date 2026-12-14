import Link from 'next/link';
export const Card=({children,className=''}:{children:any;className?:string})=><div className={`bg-neutral-50 border border-neutral-200 rounded-2xl p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] ${className}`}>{children}</div>;
export const Stat=({label,value,sub}:{label:string;value:string;sub?:string})=><Card className='bg-white'><p className='text-sm text-neutral-500'>{label}</p><p className='text-3xl font-extrabold mt-2 tracking-tight'>{value}</p>{sub&&<p className='text-sm text-green-700 mt-1'>{sub}</p>}</Card>;
export const Badge=({children,tone='grey'}:{children:any;tone?:string})=><span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${tone==='green'?'bg-green-100 text-green-800':tone==='red'?'bg-red-100 text-red-700':tone==='yellow'?'bg-yellow-100 text-yellow-800':'bg-neutral-200 text-neutral-700'}`}>{children}</span>;
export const Empty=({title,text}:{title:string;text:string})=><Card className='text-center py-10 bg-white'><h3 className='font-bold text-lg'>{title}</h3><p className='text-neutral-500 mt-2'>{text}</p></Card>;
export const Btn=({href,children,outline,green}:{href:string;children:any;outline?:boolean;green?:boolean})=><Link href={href} className={outline?'inline-block border border-black px-6 py-3.5 min-h-[52px] inline-flex items-center justify-center rounded-xl font-bold bg-white hover:bg-neutral-50':green?'inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-3.5 min-h-[52px] inline-flex items-center justify-center rounded-xl font-bold':'inline-block bg-black text-white px-6 py-3.5 min-h-[52px] inline-flex items-center justify-center rounded-xl font-bold hover:bg-neutral-800'}>{children}</Link>;
export const Title=({title,sub}:{title:string;sub?:string})=><div className='mb-6'><h1 className='text-3xl md:text-5xl font-extrabold tracking-tight'>{title}</h1>{sub&&<p className='text-neutral-500 mt-2 max-w-3xl'>{sub}</p>}</div>;
export const Logo=()=><span className='flex items-center gap-2 font-extrabold text-2xl tracking-tight'><span className='bg-green-600 text-white rounded-xl w-10 h-10 grid place-items-center'><svg width='18' height='18' viewBox='0 0 24 24' fill='currentColor'><path d='M8 5v14l11-7z'/></svg></span>EarnHub</span>;
export const TaskIcon=({slug}:{slug:string})=>{
 const paths:any={
  'first-person-household':'M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z',
  'cooking-kitchen':'M4 10h16v2H4zM6 12h12l-1.5 9h-9zM9 7a3 3 0 0 1 6 0',
  'trade-workplace':'M4 8h16v12H4zM9 8V5h6v3M4 13h16',
  'everyday-activities':'M5 4h14v16H5zM8 8h8M8 12h8M8 16h5',
  'driving-dashcam':'M5 16l1.5-6A2 2 0 0 1 8.4 8.5h7.2a2 2 0 0 1 1.9 1.5L19 16v4h-2.5v-2h-9v2H5z'};
 return <span className='inline-grid place-items-center w-12 h-12 rounded-xl bg-green-100 text-green-700'><svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinejoin='round'><path d={paths[slug]||paths['everyday-activities']}/></svg></span>};
export function DemoBanner(){return <div className='bg-yellow-50 border border-yellow-200 text-yellow-900 rounded-xl px-4 py-3 text-sm mb-5'><b>Preview / demo mode:</b> Supabase is not configured yet, so balances are empty and sample cards are labelled. No real earnings are claimed. Add env vars (see README) to go live.</div>}
