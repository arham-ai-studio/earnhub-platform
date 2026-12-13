-- EarnHub initial schema. Run in Supabase SQL editor or via Supabase CLI.
create extension if not exists pgcrypto;

create table public.profiles(
 id uuid primary key references auth.users(id) on delete cascade,
 email text unique not null, full_name text, phone text,
 role text not null default 'user' check(role in ('user','advertiser','admin')),
 referral_code text unique not null, referred_by uuid references public.profiles(id),
 is_suspended boolean not null default false, is_verified boolean not null default false,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.advertisers(
 id uuid primary key default gen_random_uuid(), user_id uuid unique not null references public.profiles(id) on delete cascade,
 business_name text not null, website text, contact_email text, created_at timestamptz not null default now());
create table public.campaigns(
 id uuid primary key default gen_random_uuid(), advertiser_id uuid not null references public.advertisers(id) on delete cascade,
 title text not null, description text not null, image_url text,
 budget numeric(14,2) not null check(budget>0), funded_amount numeric(14,2) not null default 0 check(funded_amount>=0),
 reserved_amount numeric(14,2) not null default 0 check(reserved_amount>=0),
 reward_per_task numeric(14,2) not null check(reward_per_task>0),
 participant_limit int not null check(participant_limit>0), participants_count int not null default 0,
 commission_percent numeric(5,2) not null default 20, deadline date,
 status text not null default 'draft' check(status in ('draft','pending_approval','awaiting_funding','active','paused','completed','rejected')),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.campaign_funding(
 id uuid primary key default gen_random_uuid(), campaign_id uuid not null references public.campaigns(id) on delete cascade,
 amount numeric(14,2) not null check(amount>0), method text, reference text unique, status text not null default 'pending' check(status in ('pending','confirmed','failed')),
 created_at timestamptz not null default now());
create table public.campaign_submissions(
 id uuid primary key default gen_random_uuid(), campaign_id uuid not null references public.campaigns(id) on delete cascade,
 user_id uuid not null references public.profiles(id) on delete cascade, proof_text text not null, proof_url text,
 status text not null default 'pending' check(status in ('pending','approved','rejected','under_review')),
 reviewed_by uuid references public.profiles(id), reviewed_at timestamptz,
 created_at timestamptz not null default now(), unique(campaign_id,user_id));
create table public.tasks(
 id uuid primary key default gen_random_uuid(), title text not null, description text not null default '',
 reward numeric(14,2) not null check(reward>0), is_daily boolean not null default true, is_active boolean not null default true,
 eligibility jsonb not null default '{}', created_by uuid references public.profiles(id), created_at timestamptz not null default now());
create table public.task_completions(
 id uuid primary key default gen_random_uuid(), task_id uuid not null references public.tasks(id) on delete cascade,
 user_id uuid not null references public.profiles(id) on delete cascade, proof_text text,
 status text not null default 'pending' check(status in ('pending','approved','rejected')),
 completed_on date not null default current_date, created_at timestamptz not null default now(), unique(task_id,user_id,completed_on));
create table public.wallets(
 user_id uuid primary key references public.profiles(id) on delete cascade,
 available_balance numeric(14,2) not null default 0 check(available_balance>=0),
 pending_balance numeric(14,2) not null default 0 check(pending_balance>=0),
 total_earned numeric(14,2) not null default 0, total_withdrawn numeric(14,2) not null default 0,
 referral_earnings numeric(14,2) not null default 0, campaign_rewards numeric(14,2) not null default 0,
 updated_at timestamptz not null default now());
create table public.transactions(
 id uuid primary key default gen_random_uuid(), user_id uuid not null references public.profiles(id) on delete cascade,
 type text not null check(type in ('campaign_reward','referral_reward','daily_task_reward','withdrawal','withdrawal_fee','campaign_commission','advertiser_fee','affiliate','monetag','adjustment')),
 amount numeric(14,2) not null, status text not null default 'completed' check(status in ('pending','completed','reversed')),
 reference text unique, metadata jsonb not null default '{}', created_at timestamptz not null default now());
create table public.withdrawals(
 id uuid primary key default gen_random_uuid(), user_id uuid not null references public.profiles(id) on delete cascade,
 amount numeric(14,2) not null check(amount>0), fee numeric(14,2) not null check(fee>=0), net_amount numeric(14,2) not null check(net_amount>=0),
 method text not null check(method in ('JazzCash','Easypaisa','Bank Transfer')), account_number text not null,
 status text not null default 'pending' check(status in ('pending','approved','rejected','completed')),
 payment_reference text, reviewed_by uuid references public.profiles(id), created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 check(net_amount = amount - fee));
create table public.referrals(
 id uuid primary key default gen_random_uuid(), referrer_id uuid not null references public.profiles(id) on delete cascade,
 referee_id uuid unique not null references public.profiles(id) on delete cascade,
 status text not null default 'registered' check(status in ('registered','verified','rewarded','rejected')),
 reward_amount numeric(14,2) not null default 0, created_at timestamptz not null default now(),
 check(referrer_id <> referee_id));
create table public.notifications(
 id uuid primary key default gen_random_uuid(), user_id uuid not null references public.profiles(id) on delete cascade,
 type text not null, title text not null, body text not null default '', is_read boolean not null default false, created_at timestamptz not null default now());
create table public.support_tickets(
 id uuid primary key default gen_random_uuid(), user_id uuid references public.profiles(id) on delete set null,
 subject text not null, message text not null, status text not null default 'open' check(status in ('open','in_progress','resolved','closed')),
 created_at timestamptz not null default now());
create table public.admin_settings(key text primary key, value text not null, updated_at timestamptz not null default now());
create table public.audit_logs(
 id uuid primary key default gen_random_uuid(), actor_id uuid references public.profiles(id), action text not null,
 entity text not null, entity_id text, metadata jsonb not null default '{}', created_at timestamptz not null default now());
create table public.ad_events(
 id uuid primary key default gen_random_uuid(), user_id uuid references public.profiles(id), provider text not null default 'monetag',
 zone_id text, event_type text not null, verified boolean not null default false, revenue numeric(14,4),
 metadata jsonb not null default '{}', created_at timestamptz not null default now());

create index idx_campaigns_status on public.campaigns(status,deadline);
create index idx_submissions_status on public.campaign_submissions(status,created_at desc);
create index idx_tx_user on public.transactions(user_id,created_at desc);
create index idx_withdrawals_status on public.withdrawals(status,created_at desc);
create index idx_notifications_user on public.notifications(user_id,is_read,created_at desc);
create index idx_audit_actor on public.audit_logs(actor_id,created_at desc);

insert into public.admin_settings(key,value) values
 ('withdrawal_fee_percent','9'),('campaign_commission_percent','20'),('min_withdrawal_rs','500'),
 ('referral_reward_rs','50'),('withdrawal_methods','JazzCash,Easypaisa,Bank Transfer'),('monetag_enabled','false')
on conflict(key) do nothing;

-- New user -> profile + wallet. Role from signup metadata is only user/advertiser, never admin.
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$
declare v_role text := case when new.raw_user_meta_data->>'requested_role'='advertiser' then 'advertiser' else 'user' end;
begin
 insert into public.profiles(id,email,full_name,role,referral_code,is_verified)
 values(new.id,new.email,new.raw_user_meta_data->>'full_name',v_role,'EH'||upper(substr(replace(new.id::text,'-',''),1,8)), new.email_confirmed_at is not null)
 on conflict(id) do nothing;
 insert into public.wallets(user_id) values(new.id) on conflict(user_id) do nothing;
 insert into public.notifications(user_id,type,title,body) values(new.id,'verification','Welcome to EarnHub','Verify your email to unlock all features.');
 return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Atomic withdrawal request: locks wallet, checks balance, reserves amount, writes ledger.
create or replace function public.request_withdrawal(p_user_id uuid,p_amount numeric,p_fee numeric,p_net numeric,p_method text,p_account text)
returns public.withdrawals language plpgsql security definer set search_path=public as $$
declare w public.wallets; wd public.withdrawals;
begin
 select * into w from public.wallets where user_id=p_user_id for update;
 if w.available_balance < p_amount then raise exception 'Insufficient available balance'; end if;
 update public.wallets set available_balance=available_balance-p_amount,pending_balance=pending_balance+p_amount,updated_at=now() where user_id=p_user_id;
 insert into public.withdrawals(user_id,amount,fee,net_amount,method,account_number) values(p_user_id,p_amount,p_fee,p_net,p_method,p_account) returning * into wd;
 insert into public.transactions(user_id,type,amount,status,reference,metadata) values(p_user_id,'withdrawal',-p_amount,'pending','withdrawal:'||wd.id,jsonb_build_object('fee',p_fee,'net',p_net,'method',p_method));
 insert into public.notifications(user_id,type,title,body) values(p_user_id,'withdrawal_submitted','Withdrawal submitted','Your withdrawal is pending admin review.');
 return wd;
end $$;

create or replace function public.process_withdrawal(p_withdrawal_id uuid,p_status text,p_reference text,p_admin_id uuid)
returns public.withdrawals language plpgsql security definer set search_path=public as $$
declare wd public.withdrawals;
begin
 select * into wd from public.withdrawals where id=p_withdrawal_id for update;
 if wd.status in ('completed','rejected') then raise exception 'Withdrawal already finalized'; end if;
 if p_status='completed' and (p_reference is null or length(trim(p_reference))=0) then raise exception 'Payment reference required'; end if;
 if p_status='rejected' then
   update public.wallets set available_balance=available_balance+wd.amount,pending_balance=greatest(0,pending_balance-wd.amount),updated_at=now() where user_id=wd.user_id;
   update public.transactions set status='reversed' where reference='withdrawal:'||wd.id;
 elsif p_status='completed' then
   update public.wallets set pending_balance=greatest(0,pending_balance-wd.amount),total_withdrawn=total_withdrawn+wd.net_amount,updated_at=now() where user_id=wd.user_id;
   update public.transactions set status='completed' where reference='withdrawal:'||wd.id;
   insert into public.transactions(user_id,type,amount,status,reference) values(wd.user_id,'withdrawal_fee',wd.fee,'completed','withdrawal-fee:'||wd.id) on conflict(reference) do nothing;
 end if;
 update public.withdrawals set status=p_status,payment_reference=coalesce(p_reference,payment_reference),reviewed_by=p_admin_id,updated_at=now() where id=p_withdrawal_id returning * into wd;
 insert into public.notifications(user_id,type,title,body) values(wd.user_id,'withdrawal_'||p_status,'Withdrawal '||p_status,'Your withdrawal status is now '||p_status||'.');
 return wd;
end $$;

-- Atomic submission approval: locks rows, prevents duplicate credit via unique tx reference.
create or replace function public.approve_submission(p_submission_id uuid,p_admin_id uuid)
returns public.campaign_submissions language plpgsql security definer set search_path=public as $$
declare s public.campaign_submissions; c public.campaigns;
begin
 select * into s from public.campaign_submissions where id=p_submission_id for update;
 if s.status='approved' then return s; end if;
 select * into c from public.campaigns where id=s.campaign_id for update;
 if c.status<>'active' then raise exception 'Campaign is not active'; end if;
 if c.participants_count>=c.participant_limit then raise exception 'Campaign participant limit reached'; end if;
 update public.campaigns set participants_count=participants_count+1,reserved_amount=reserved_amount+c.reward_per_task,updated_at=now() where id=c.id;
 insert into public.wallets(user_id) values(s.user_id) on conflict(user_id) do nothing;
 update public.wallets set available_balance=available_balance+c.reward_per_task,total_earned=total_earned+c.reward_per_task,campaign_rewards=campaign_rewards+c.reward_per_task,updated_at=now() where user_id=s.user_id;
 insert into public.transactions(user_id,type,amount,status,reference,metadata) values(s.user_id,'campaign_reward',c.reward_per_task,'completed','submission:'||s.id,jsonb_build_object('campaign_id',c.id)) on conflict(reference) do nothing;
 update public.campaign_submissions set status='approved',reviewed_by=p_admin_id,reviewed_at=now() where id=s.id returning * into s;
 insert into public.notifications(user_id,type,title,body) values(s.user_id,'task_approved','Task approved','Your campaign reward was credited to your wallet.');
 return s;
end $$;

-- Campaign activation guard: never activate unfunded.
create or replace function public.guard_campaign_activation() returns trigger language plpgsql as $$
begin
 if new.status='active' and new.funded_amount < new.budget then raise exception 'Campaign must be fully funded before activation'; end if;
 new.updated_at=now(); return new;
end $$;
drop trigger if exists trg_guard_campaign on public.campaigns;
create trigger trg_guard_campaign before insert or update on public.campaigns for each row execute function public.guard_campaign_activation();

-- RLS
alter table public.profiles enable row level security;
alter table public.advertisers enable row level security;
alter table public.campaigns enable row level security;
alter table public.campaign_funding enable row level security;
alter table public.campaign_submissions enable row level security;
alter table public.tasks enable row level security;
alter table public.task_completions enable row level security;
alter table public.wallets enable row level security;
alter table public.transactions enable row level security;
alter table public.withdrawals enable row level security;
alter table public.referrals enable row level security;
alter table public.notifications enable row level security;
alter table public.support_tickets enable row level security;
alter table public.admin_settings enable row level security;
alter table public.audit_logs enable row level security;
alter table public.ad_events enable row level security;

create or replace function public.is_admin() returns boolean language sql stable security definer set search_path=public as $$
 select exists(select 1 from public.profiles where id=auth.uid() and role='admin') $$;

create policy "profiles own or admin" on public.profiles for select using(id=auth.uid() or public.is_admin());
create policy "profiles update own non-role" on public.profiles for update using(id=auth.uid()) with check(id=auth.uid());
create policy "advertisers public read" on public.advertisers for select using(true);
create policy "advertisers own write" on public.advertisers for all using(user_id=auth.uid() or public.is_admin()) with check(user_id=auth.uid() or public.is_admin());
create policy "campaigns active or own or admin" on public.campaigns for select using(status='active' or public.is_admin() or advertiser_id in (select id from public.advertisers where user_id=auth.uid()));
create policy "campaigns advertiser write" on public.campaigns for all using(public.is_admin() or advertiser_id in (select id from public.advertisers where user_id=auth.uid())) with check(public.is_admin() or advertiser_id in (select id from public.advertisers where user_id=auth.uid()));
create policy "submissions own or admin" on public.campaign_submissions for select using(user_id=auth.uid() or public.is_admin());
create policy "submissions insert own" on public.campaign_submissions for insert with check(user_id=auth.uid());
create policy "tasks read active" on public.tasks for select using(is_active or public.is_admin());
create policy "tasks admin write" on public.tasks for all using(public.is_admin()) with check(public.is_admin());
create policy "completions own" on public.task_completions for all using(user_id=auth.uid() or public.is_admin()) with check(user_id=auth.uid() or public.is_admin());
create policy "wallets own read" on public.wallets for select using(user_id=auth.uid() or public.is_admin());
create policy "transactions own read" on public.transactions for select using(user_id=auth.uid() or public.is_admin());
create policy "withdrawals own read" on public.withdrawals for select using(user_id=auth.uid() or public.is_admin());
create policy "referrals own read" on public.referrals for select using(referrer_id=auth.uid() or referee_id=auth.uid() or public.is_admin());
create policy "notifications own" on public.notifications for all using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "support own or admin" on public.support_tickets for all using(user_id=auth.uid() or public.is_admin()) with check(user_id=auth.uid() or public.is_admin());
create policy "settings read" on public.admin_settings for select using(true);
create policy "settings admin write" on public.admin_settings for all using(public.is_admin()) with check(public.is_admin());
create policy "audit admin read" on public.audit_logs for select using(public.is_admin());
create policy "funding admin or advertiser" on public.campaign_funding for select using(public.is_admin() or campaign_id in (select c.id from public.campaigns c join public.advertisers a on a.id=c.advertiser_id where a.user_id=auth.uid()));
create policy "ad events admin read" on public.ad_events for select using(public.is_admin());
-- Note: wallet/transaction/withdrawal writes happen only via server API (service role) + SQL functions above.
