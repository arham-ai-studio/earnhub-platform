-- EarnHub DB fix (prepared 2026-12-14)
-- Live DB currently has wrong schema: payout_inr/file_size_mb, rates 3/4/5.
-- Site code needs: resolution, description, approved_hours, user_earnings_rs, reviewed_by + approve_video_submission RPC.
-- video_submissions was empty (0 records) at last check, so drop/recreate loses nothing.
-- Run this whole file once in Supabase SQL editor (project earnhub).
drop table if exists public.video_submissions cascade;
drop table if exists public.video_tasks cascade;

-- EarnHub pivot: video submissions for AI training (run in Supabase SQL editor)
create table if not exists public.video_tasks(
 slug text primary key, title text not null, description text not null default '',
 requirements text not null default '', buyer_rate_usd_per_hour numeric(10,2) not null check(buyer_rate_usd_per_hour>0),
 is_active boolean not null default true, created_at timestamptz not null default now());
create table if not exists public.video_submissions(
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references public.profiles(id) on delete cascade,
 task_slug text not null references public.video_tasks(slug),
 video_url text not null, duration_minutes numeric(12,2) not null check(duration_minutes>0),
 resolution text not null default '1080p', description text not null default '',
 consent boolean not null default false check(consent=true),
 status text not null default 'pending' check(status in ('pending','approved','rejected')),
 approved_hours numeric(12,4), buyer_rate_usd_per_hour numeric(10,2),
 user_share_percent numeric(5,2) not null default 50,
 user_earnings_usd numeric(14,2), user_earnings_rs numeric(14,2),
 review_note text, reviewed_by uuid references public.profiles(id), reviewed_at timestamptz,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create index if not exists idx_video_sub_status on public.video_submissions(status,created_at desc);
create index if not exists idx_video_sub_user on public.video_submissions(user_id,created_at desc);

insert into public.video_tasks(slug,title,description,requirements,buyer_rate_usd_per_hour) values
 ('first-person-household','First-Person Household Chores','Cooking, cleaning, laundry, everyday home tasks, hands visible.','1080p+, steady, both hands visible, real activity.',4),
 ('cooking-kitchen','Cooking & Kitchen Work','Real cooking start to finish.','1080p+, clear hands/workspace, original footage.',4),
 ('trade-workplace','Trade & Workplace Tasks','Real shop/workshop/farm/job-site work.','1080p+, workplace permission, no customer faces/documents.',6),
 ('everyday-activities','Everyday Activities Archive','Own raw unedited everyday footage archive.','1080p+, raw preferred, 5+ hours stronger, own rights.',10),
 ('driving-dashcam','Driving / Dashcam Footage','Own driving footage, city/highway/village.','1080p+, fixed camera, never hand-held while driving.',4)
on conflict(slug) do update set title=excluded.title,description=excluded.description,requirements=excluded.requirements,buyer_rate_usd_per_hour=excluded.buyer_rate_usd_per_hour,is_active=true;

-- allow video_reward in ledger
alter table public.transactions drop constraint if exists transactions_type_check;
alter table public.transactions add constraint transactions_type_check check(type in ('video_reward','campaign_reward','referral_reward','daily_task_reward','withdrawal','withdrawal_fee','campaign_commission','advertiser_fee','affiliate','monetag','adjustment'));

insert into public.admin_settings(key,value) values ('user_share_percent','50')
on conflict(key) do update set value='50';

create or replace function public.approve_video_submission(
 p_submission_id uuid,p_admin_id uuid,p_approved_hours numeric,p_buyer_rate_usd numeric,
 p_user_share_percent numeric default 50,p_usd_pkr numeric default 280,p_note text default '')
returns public.video_submissions language plpgsql security definer set search_path=public as $$
declare s public.video_submissions; v_user_usd numeric; v_user_rs numeric;
begin
 if p_approved_hours<=0 or p_buyer_rate_usd<=0 or p_usd_pkr<=0 then raise exception 'Hours, buyer rate and FX must be positive'; end if;
 select * into s from public.video_submissions where id=p_submission_id for update;
 if not found then raise exception 'Submission not found'; end if;
 if s.status='approved' then return s; end if;
 if s.status='rejected' then raise exception 'Submission already rejected'; end if;
 v_user_usd := round(p_approved_hours * p_buyer_rate_usd * p_user_share_percent/100, 2);
 v_user_rs := round(v_user_usd * p_usd_pkr, 2);
 insert into public.wallets(user_id) values(s.user_id) on conflict(user_id) do nothing;
 update public.wallets set available_balance=available_balance+v_user_rs,total_earned=total_earned+v_user_rs,updated_at=now() where user_id=s.user_id;
 insert into public.transactions(user_id,type,amount,status,reference,metadata)
 values(s.user_id,'video_reward',v_user_rs,'completed','video:'||s.id,
  jsonb_build_object('approved_hours',p_approved_hours,'buyer_rate_usd_per_hour',p_buyer_rate_usd,'user_share_percent',p_user_share_percent,'user_usd',v_user_usd,'usd_pkr',p_usd_pkr))
 on conflict(reference) do nothing;
 update public.video_submissions set status='approved',approved_hours=p_approved_hours,buyer_rate_usd_per_hour=p_buyer_rate_usd,
  user_share_percent=p_user_share_percent,user_earnings_usd=v_user_usd,user_earnings_rs=v_user_rs,
  review_note=p_note,reviewed_by=p_admin_id,reviewed_at=now(),updated_at=now()
 where id=s.id returning * into s;
 insert into public.notifications(user_id,type,title,body) values(s.user_id,'video_approved','Video approved','Your approved video earnings were credited to your wallet.');
 return s;
end $$;

alter table public.video_tasks enable row level security;
alter table public.video_submissions enable row level security;
drop policy if exists "video tasks read active" on public.video_tasks;
create policy "video tasks read active" on public.video_tasks for select using(is_active or public.is_admin());
drop policy if exists "video tasks admin write" on public.video_tasks;
create policy "video tasks admin write" on public.video_tasks for all using(public.is_admin()) with check(public.is_admin());
drop policy if exists "video submissions own or admin" on public.video_submissions;
create policy "video submissions own or admin" on public.video_submissions for select using(user_id=auth.uid() or public.is_admin());
drop policy if exists "video submissions insert own" on public.video_submissions;
create policy "video submissions insert own" on public.video_submissions for insert with check(user_id=auth.uid() and consent=true);


-- Verification (run after, expect rates 4,4,6,10,4 and user_earnings_rs column):
-- select slug,buyer_rate_usd_per_hour from public.video_tasks order by slug;
-- select column_name from information_schema.columns where table_schema='public' and table_name='video_submissions' order by ordinal_position;
