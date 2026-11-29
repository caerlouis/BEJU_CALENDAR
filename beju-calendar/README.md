# Beju Studio booking calendar
Next.js app for Vercel with shared Supabase database. All times are entered as Philippine local time. Same-day events only. Team access uses a shared HTTP Basic password, not individual accounts.

1. Create a Supabase project. In SQL Editor run schema.sql once.
2. Copy .env.example to .env.local; enter the project URL, server-only service role key, and a strong unique studio password. Never share the service role key or commit .env.local.
3. Install Node.js 20+ and run npm install then npm run dev. Open http://localhost:3000. Username: beju; password: your STUDIO_PASSWORD.
4. Upload this folder to a private GitHub repository (including package.json and app). Import the repository in Vercel as a Next.js project. Add the three environment variables in Vercel project settings before deploying. Deploy, then share the HTTPS URL and studio password only with your team.
5. Test adding a booking with two shooters, editing it, refreshing on another device, and deleting a test booking. Overlap warnings are advisory and not enforced atomically by the database. Refresh to fetch changes made on other devices.

No deployment or live database is included. Shared password does not provide per-user audit logs or permissions. The project needs dependencies installed and live testing before production use.
