# EarnHub Platform

All-in-one earning platform + advertiser marketplace. Premium white/black UI.
Stack: Next.js (App Router) + TypeScript + Tailwind CSS + Supabase (Auth/Postgres/Storage) + Vercel-ready.

> Status: LIVE on Vercel (production, free Hobby): https://earnhub-platform-earnhub3.vercel.app . Supabase SQL migration run (16 tables), anon + service-role keys set in Vercel env, Auth Site URL + redirect URLs saved, Google provider ENABLED (Continue with Google only). Google OAuth consent screen is in Testing mode with Boss as sole test user — only test users can Google-login until the OAuth app is published (branding homepage/privacy URLs needed). Monetag site added (ID 3620334, Not verified); `public/sw.js` verification file placed, pending Monetag Verify click + incentivized approval — Watch Ads stays disabled (`NEXT_PUBLIC_MONETAG_ENABLED=false`). GitHub repo https://github.com/arham-ai-studio/earnhub-platform . No fake earnings are claimed.

## Completed features
- Public pages: Home ("Turn Your Time Into Rewards"), About, How It Works, Advertise, Contact, FAQ, Login, Register, Forgot/Reset password, Privacy, Terms, Refund, Marketplace.
- Auth: **Continue with Google only** (Supabase Google OAuth, `/auth/callback` code exchange via @supabase/ssr cookie session). No email/password signup or login UI; forgot/reset pages explain Google-only sign-in. Logout, protected routes (middleware), profile, roles user/advertiser/admin. Client-provided roles/balances are never trusted; admin role can only be set in DB.
- User dashboard: Overview stats, Earn Money, Watch Ads (disabled module), Sponsored Tasks + proof submit, Daily Tasks, Referrals (unique code/link, self-referral blocked), Wallet, Withdraw, Transactions, Profile, Support.
- Advertiser: business profile, create campaign (title/description/image/budget/reward/limit/deadline), approval flow, statuses draft/pending_approval/awaiting_funding/active/paused/completed/rejected, fund-before-activation guard in SQL, submissions, payments.
- Marketplace: campaign cards with reward/slots/deadline, proof submission, submission statuses, duplicate prevention (unique constraint + API check), only approved submissions reward.
- Wallet: available/pending/total earned/withdrawn/referral/campaign, immutable transaction ledger (unique references), server-side only, atomic SQL functions, no negative balances.
- Withdrawals: configurable 9% fee (Rs. 1,000 → Rs. 90 fee → Rs. 910 net, shown before confirm), JazzCash/Easypaisa/Bank, configurable minimum, admin approve/reject/record reference/mark completed (reference required).
- Admin: stats, users/suspend, advertisers, campaigns approve/reject, daily tasks, submissions, withdrawals, revenue reports, transactions, support, settings (fee/commission/referral), audit logs. Server-side admin checks on APIs.
- Owner revenue: separate Monetag / campaign commission (20% default) / advertiser fees / withdrawal fees / affiliate. No double counting; unverified Monetag estimates are not revenue.
- Notifications table + API for task/campaign/withdrawal/referral/verification events.
- Security: RLS policies on all tables, server API validation, rate-limit structure, audit logging, service role key server-only.
- Tests: vitest unit tests for 9% fee, commission, wallet calc, referral self-check, duplicates, activation guard, role guards.

## Pending
1. Boss Continue-with-Google login test, then admin promotion in DB.
2. Publish Google OAuth app (branding homepage/privacy URLs) so the public can Google-login; currently Testing mode, test users only.
3. Monetag: Verify click for site 3620334, then written confirmation that an incentivized format is approved. Watch Ads stays disabled until then.
4. Payment gateway / manual funding confirmation for advertiser campaign funding and user payouts (JazzCash/Easypaisa/bank are manual admin-confirmed for now).

## Install & run locally
```bash
npm install
cp .env.example .env.local   # fill values, or leave empty for demo mode
npm run dev                  # http://localhost:3000
npm test
npm run build && npm start
```

## Environment variables
See `.env.example`:
- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (public)
- `SUPABASE_SERVICE_ROLE_KEY` (server only — never commit, never expose to browser)
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_MONETAG_ENABLED=false`, `NEXT_PUBLIC_MONETAG_ZONE_ID`, `MONETAG_PUBLISHER_ID`
- `WITHDRAWAL_FEE_PERCENT=9`, `CAMPAIGN_COMMISSION_PERCENT=20`, `MIN_WITHDRAWAL_RS=500`

## Supabase setup
1. Create a free project at supabase.com.
2. SQL Editor → paste `supabase/migrations/0001_init.sql` → Run. (Or Supabase CLI: `supabase db push`.)
3. Authentication → Providers → enable **Google** (only provider used). Create a Google Cloud OAuth 2.0 Web client and paste its Client ID + Secret into Supabase Google provider settings. In Google Cloud, authorized redirect URI must be: `https://lczklhamtikdgzeswrca.supabase.co/auth/v1/callback`. In Supabase Authentication → URL Configuration: Site URL `https://earnhub-platform-earnhub3.vercel.app`, redirect URLs `https://earnhub-platform-earnhub3.vercel.app/auth/callback` and `http://localhost:3000/auth/callback`.
4. Storage: create a public bucket `campaign-images` if advertiser image uploads are needed (image URL field works without it).
5. Copy Project URL + anon key + service_role key into `.env.local` / Vercel env vars.

## Admin setup
Continue with Google once to create your account, then in Supabase SQL editor promote yourself (only you can do this):
```sql
update public.profiles set role='admin' where email='YOUR_EMAIL';
```

## Monetag setup & compliance
1. Add the site in Monetag, complete website verification, get zone/publisher IDs.
2. Ask Monetag support in writing whether incentivized (rewarded) ads are allowed for this site/format. Do not enable Watch Ads without that approval.
3. Only then set `NEXT_PUBLIC_MONETAG_ENABLED=true` + zone ID and add the official Monetag code for the approved format.
4. Rules baked into the app: never reward ad clicks, no artificial impressions, no auto-refresh, no forced redirects, ordinary display ads are never paid-to-view, no invented APIs/callbacks. Revenue is reported only when verified.

## GitHub push (repo: earnhub-platform)
```bash
git init && git add . && git commit -m "EarnHub platform v1"
# create empty repo named earnhub-platform on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/earnhub-platform.git
git branch -M main && git push -u origin main
```
Never commit `.env.local` or secret keys (`.gitignore` already excludes them).

## Vercel deployment checklist
- [ ] Push to GitHub, import repo in Vercel (framework: Next.js, defaults fine).
- [ ] Add all env vars in Vercel → Settings → Environment Variables.
- [ ] Supabase migration run + auth redirect URLs updated with production domain.
- [ ] Admin user promoted in DB.
- [ ] Monetag verified + approval confirmed before enabling.
- [ ] Test Continue with Google → dashboard → campaign → submission → approval → wallet → withdrawal request → admin completion with reference.
- [ ] Attach custom domain when ready (optional, paid).

## Testing
```bash
npm test          # vitest unit tests
npm run build     # production build must pass
```
