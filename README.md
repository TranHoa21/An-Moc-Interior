# An Mộc Interior

Next.js 15 (App Router), TypeScript, Tailwind CSS and PostgreSQL/Supabase-ready architecture.

## Start

1. `npm install`
2. Copy `.env.example` to `.env.local` and add Supabase values when ready.
3. `npm run dev`

## Structure

- `src/app`: routes, metadata and API endpoints
- `src/components`: presentation-only reusable components
- `src/lib`: content/domain data, Supabase services can live here
- `supabase/schema.sql`: initial PostgreSQL schema

All public pages are present: Work, Services, About, Process, Materials, Workshop, Journal and Contact — including project/article/material details, 404, sitemap and robots.

## CMS and database

Run `supabase/schema.sql` in the Supabase SQL editor. The dashboard UI is at `/admin`; when production credentials are available, connect its CRUD actions to the matching tables. The contact endpoint already inserts into `contacts` whenever the two Supabase environment variables are configured, and otherwise remains safe for frontend preview.
