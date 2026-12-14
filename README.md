# EarnHub Platform

Video submissions for AI training. Premium white/black UI.
Stack: Next.js (App Router) + TypeScript + Tailwind CSS + Supabase (Auth/Postgres) + Vercel.
Live: https://earnhub-platform-earnhub3.vercel.app · GitHub: https://github.com/arham-ai-studio/earnhub-platform

> Pivot 2026-12-14 (Boss order): ALL old earning methods removed — sponsored tasks, daily tasks, watch ads, referrals, advertiser marketplace/campaigns. Old URLs redirect to Video Tasks/home. No Adsterra/Monetag integration.

## Model
- Users submit their OWN original videos (link: Drive/YouTube unlisted/Dropbox) for AI training buyers.
- Paid per APPROVED hour at **50% of buyer price**. Examples in PKR (approx Rs. 280/$1): buyer Rs. 1,120/hr → user Rs. 560/hr; buyer Rs. 2,800/hr → user Rs. 1,400/hr.
- Payment only after buyer approval/payment; can take 30–60 days or longer. No guaranteed income; example rates labelled.
- Requirements: 1080p+, original footage, written consent/license, no copyrighted or other people's videos without permission.
- Withdrawals: JazzCash/Easypaisa/Bank, 9% fee shown before confirm (Rs. 1,000 → Rs. 90 fee → Rs. 910 net), min Rs. 500.

## Pages
- Public: Home ("Submit Videos, Earn Per Hour"), How It Works, FAQ, About, Contact, Privacy, Terms, Refund, Login/Register (Continue with Google only).
- User: Overview, Video Tasks (seeded tasks with buyer + 50% user rate), Submit Video (task, link, duration, resolution, consent), My Submissions (pending/approved/rejected, approved hours, earnings), Wallet, Withdraw, Transactions, Profile, Support.
- Admin: Overview, Users, Video Submissions (approve with approved hours + actual buyer rate in Rs./hr → wallet credited 50% via ledger; reject), Withdrawals, Revenue (50/50 split), Transactions, Support, Settings, Audit Logs.

## Seeded video tasks (example buyer rates)
| Task | Buyer example | User 50% |
|---|---|---|
| First-Person Household Chores | Rs. 1,120/hr | Rs. 560/hr |
| Cooking & Kitchen Work | Rs. 1,120/hr | Rs. 560/hr |
| Trade & Workplace Tasks | Rs. 1,680/hr | Rs. 840/hr |
| Everyday Activities Archive | Rs. 2,800/hr | Rs. 1,400/hr |
| Driving / Dashcam Footage | Rs. 1,120/hr | Rs. 560/hr |

## Database
1. `supabase/migrations/0001_init.sql` — already run on live Supabase (profiles, wallets, transactions, withdrawals, etc.).
2. **`supabase/migrations/0002_video.sql` — MUST be run** in Supabase SQL editor: `video_tasks` + `video_submissions` tables, RLS, seeded tasks, `video_reward` ledger type, `approve_video_submission()` atomic wallet credit at 50%. Until it is run, submit/list APIs return a clear 503 setup message (no fake success); public/task pages still work.

## Env
`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (server only), `NEXT_PUBLIC_SITE_URL`, `WITHDRAWAL_FEE_PERCENT=9`, `USER_SHARE_PERCENT=50`, `MIN_WITHDRAWAL_RS=500`.

## Run / test / build
```bash
npm install
npm run dev
npm test
npm run build
```

## Pending
1. Run `0002_video.sql` in Supabase SQL editor.
2. Boss Google login test → admin promotion in DB.
3. Buyer check: Newsflare AI requires 18+ and filmed-by-you footage (no agency/third-party); Dovra excludes Pakistan (Latin America only). No buyer/rate confirmed yet — copy is waitlist-style, tasks are target categories, 50% applies if/when footage is licensed.
