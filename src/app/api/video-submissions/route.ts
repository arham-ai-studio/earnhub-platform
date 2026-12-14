import {NextResponse} from 'next/server';import {requireUser,rateLimit,err,isNonEmpty} from '@/lib/server';import {videoTasks} from '@/lib/video';
const missing=(m:string)=>/video_submissions|schema cache|does not exist/i.test(m||'');
export async function GET(req:Request){
 const r:any=await requireUser(req);if(r.error)return r.error;
 const {data,error}=await r.admin.from('video_submissions').select('*').eq('user_id',r.user.id).order('created_at',{ascending:false});
 if(error)return err(missing(error.message)?'Video submissions table is not set up yet. Run supabase/migrations/0002_video.sql in Supabase SQL editor.':error.message,503);
 return NextResponse.json({submissions:data||[]});
}
export async function POST(req:Request){
 if(!rateLimit(req,20))return err('Too many requests',429);
 const b=await req.json().catch(()=>({}));
 const task=videoTasks.find(t=>t.slug===b.taskSlug);
 if(!task)return err('Choose a valid video task');
 if(!isNonEmpty(b.videoUrl,1000)||!/^https?:\/\//.test(b.videoUrl))return err('A valid video link (https) is required');
 const duration=Number(b.durationMinutes);if(!Number.isFinite(duration)||duration<=0||duration>100000)return err('Duration in minutes is required');
 if(b.consent!==true)return err('Consent/license confirmation is required');
 if(b.criteriaConfirmed!==true)return err('All 100% submit criteria must be confirmed before submitting');
 if(!['1080p','1440p','4K'].includes(String(b.resolution||'')))return err('Resolution must be 1080p or higher');
 const r:any=await requireUser(req);if(r.error)return r.error;
 const {data,error}=await r.admin.from('video_submissions').insert({user_id:r.user.id,task_slug:task.slug,video_url:b.videoUrl.trim(),duration_minutes:duration,resolution:String(b.resolution||'1080p').slice(0,50),description:String(b.description||'').slice(0,2000),consent:true,status:'pending'}).select().single();
 if(error)return err(missing(error.message)?'Video submissions table is not set up yet. Run supabase/migrations/0002_video.sql in Supabase SQL editor.':error.message,503);
 return NextResponse.json({message:'Video submitted. It earns only if a buyer approves hours; payment can take 30-60 days or longer.',submission:data});
}
