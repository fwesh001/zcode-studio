# ZCODE Studio Admin — setup (5 minutes)

Admin lives at **https://studio.zabdiel.tech/admin** (login: `/admin/login`).
Modelled on the Dabis portfolio CMS: overview, work, services, pricing, FAQ,
testimonials, blog, leads, settings, media upload, security.

## 1. Admin login (required)
In Vercel → zcode-studio → Settings → Environment Variables (Production), add:
- `ADMIN_EMAIL` — e.g. hello@zabdiel.cv
- `ADMIN_PASSWORD` — a strong password only you know (never send it in chat)
- `ADMIN_SESSION_SECRET` — any long random string (32+ chars)

Redeploy. Login then works. No demo bypass by design.

## 2. Database so edits save (required for CRUD + leads)
1. Create a free Supabase project (or reuse one you own).
2. SQL Editor → paste `supabase/migrations/001_zcode_admin.sql` → Run.
   (Creates tables, RLS, and public storage bucket `zcode-media`.)
3. Vercel env vars:
   - `NEXT_PUBLIC_SUPABASE_URL` — project URL
   - `SUPABASE_SERVICE_ROLE_KEY` — service-role key (server only, never in chat/code)
4. Redeploy, open `/admin`, click **Seed Supabase from current site**.
5. From then on: admin edits update the live site (cache revalidates),
   contact-form enquiries land in **Leads**, media uploads work.

Until step 2, the public site serves the built-in content and admin is
read-only preview — nothing breaks.

## Notes
- Change password: update `ADMIN_PASSWORD` in Vercel + redeploy.
  Rotate `ADMIN_SESSION_SECRET` too to log out all sessions.
- Lead pipeline statuses: new → contacted → quoted → won / lost.
- Blog posts: draft until Published is ticked; public at `/blog`.
- Analytics: Vercel Analytics dashboard (already installed).
