# AgentOS Directory

A trusted library of validated AI workflow blueprints for freelancers, agencies, and operators.

## Stack

- **Frontend:** Next.js 16 (App Router) + React 19 + Tailwind CSS 4
- **Backend:** Next.js API Routes
- **Database:** PostgreSQL (Supabase)
- **Content:** MDX (in-repo, Git-based)
- **Hosting:** Vercel
- **Email:** Resend + React Email
- **Analytics:** Plausible + Sentry

## Project Structure

```
src/
  app/           # Next.js App Router pages
  components/    # Shared React components
  lib/           # Utilities, API clients, types
content/
  blueprints/    # MDX workflow blueprint files
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Copy `.env.example` to `.env.local` and fill in:

- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase anon key
- `RESEND_API_KEY` — Resend API key
