# Seva Parivartan · सेवा परिवर्तन

**Mutual transfer matching for government school teachers.**

🌐 **Live at [sevaparivartan.in](https://sevaparivartan.in)** · also available at [seva-parivartan-three.vercel.app](https://seva-parivartan-three.vercel.app)

Seva Parivartan helps government employees who want to change their posting location find each other. A teacher registers with their current district and the district they want; the platform finds a **2-way match** — someone posted in the desired district who wants to come to theirs. Both can then connect and apply for mutual transfer together through their department's official process.

> **Disclaimer:** Seva Parivartan is an independent platform that only helps employees find each other. It is not an official government website, and it does not process or approve transfers.

---

## Who it is for

- Teachers of **Kendriya Vidyalaya Sangathan (KVS)**, **Navodaya Vidyalaya Samiti (NVS)**, **state government schools**, **Sainik Schools** and **Railway Schools**
- Designations: **PGT, TGT, PRT and Lecturer**
- Currently covering all **75 districts of Uttar Pradesh**

## How it works

1. **Register and fill your profile** — sign in with Google, then enter your designation, subject, organisation, current posting district and desired district.
2. **See your matches** — employees who want your district and are posted in the district you want appear on your dashboard.
3. **Connect and apply together** — send a connection request. Once accepted, exchange mobile numbers and apply for mutual transfer through official channels.

## Matching rules

Two teachers match only when **all** of these hold:

- A's current district = B's desired district, **and** B's current district = A's desired district
- Same **designation** (PGT with PGT, TGT with TGT, …)
- Same **organisation** (a KVS teacher cannot mutually transfer with a state school teacher)
- Same **subject** (not required for PRT primary teachers, who teach all subjects)
- Both profiles are complete and active

**Privacy:** mobile numbers stay hidden until both sides accept a connection request.

---

## Tech stack

| Layer    | Tech                                                        |
|----------|-------------------------------------------------------------|
| Frontend | Next.js 16 (App Router) + React 19 + Tailwind CSS + shadcn/ui |
| Backend  | Node.js + Express 5 + TypeScript, bundled with esbuild      |
| Database | Supabase (PostgreSQL)                                       |
| Auth     | Supabase Auth with Google OAuth                             |
| Hosting  | Vercel (web + api as two services, one domain)              |

## Project structure

```
seva-parivartan/
├── web/                 # Next.js frontend (home, login, dashboard, profile, connections)
├── api/                 # Express + TypeScript backend
│   └── src/routes/      # auth, profile, matches, connections, districts
├── supabase/
│   ├── schema.sql       # Base schema — run first
│   └── migrations/      # 001 districts, 002 subject + organisation
└── vercel.json          # Deploys web/ and api/ as two Vercel services
```

## Database

| Table / view       | Purpose                                                        |
|--------------------|----------------------------------------------------------------|
| `profiles`         | Teacher info: name, mobile, designation, subject, organisation, current + desired district |
| `districts`        | District list (UP districts seeded)                            |
| `connections`      | Connection requests between matched teachers                   |
| `match_candidates` | View of complete, active profiles used for matching            |

---

## Running locally

### 1. Create a Supabase project

Go to [supabase.com](https://supabase.com) → New Project. Note your **Project URL**, **anon key** and **service_role key**. Enable the **Google** provider under Authentication → Providers.

### 2. Set up the database

In the Supabase SQL Editor, run in order:

1. `supabase/schema.sql`
2. `supabase/migrations/001_add_districts_and_improve_schema.sql`
3. `supabase/migrations/002_add_subject_and_organisation.sql`

### 3. Environment variables

**`api/.env`**

```
PORT=4000
FRONTEND_URL=http://localhost:3000
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

**`web/.env.local`**

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_API_URL=http://localhost:4000
```

### 4. Run

```bash
# Terminal 1 — API on http://localhost:4000
cd api && npm install && npm run dev

# Terminal 2 — Web on http://localhost:3000
cd web && npm install && npm run dev
```

Open http://localhost:3000. For Google sign-in to work locally, add `http://localhost:3000/**` to the redirect URLs in Supabase → Authentication → URL Configuration.

---

## Deployment (Vercel)

The repo deploys as **two Vercel services** from the root `vercel.json`: `/api/*` goes to the Express API, everything else to the Next.js web app — so the whole site runs on one domain ([sevaparivartan.in](https://sevaparivartan.in)).

Production environment variables:

| Variable                        | Value                                   |
|---------------------------------|-----------------------------------------|
| `SUPABASE_URL`                  | Supabase project URL                    |
| `SUPABASE_ANON_KEY`             | Supabase anon key                       |
| `SUPABASE_SERVICE_ROLE_KEY`     | Supabase service_role key               |
| `FRONTEND_URL`                  | `https://sevaparivartan.in`             |
| `NEXT_PUBLIC_SUPABASE_URL`      | Supabase project URL                    |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key                       |

Notes:

- Do **not** set `PORT` on Vercel; the platform assigns it.
- The API is bundled into a single `dist/index.js` with esbuild during the build. A placeholder `api/dist/index.js` is committed because Vercel validates that the entrypoint exists in the repo before running the build command; the build overwrites it.
- In Supabase → Authentication → URL Configuration, the Site URL is `https://sevaparivartan.in` and `https://sevaparivartan.in/**` is an allowed redirect URL.

## API routes

All routes except auth require a Supabase access token (`Authorization: Bearer <token>`).

| Method | Path                  | Description                                  |
|--------|-----------------------|----------------------------------------------|
| POST   | `/api/auth/register`  | Register (email/password)                    |
| POST   | `/api/auth/login`     | Login                                        |
| POST   | `/api/auth/refresh`   | Refresh session                              |
| GET    | `/api/profile`        | Get your profile (auto-created on first login) |
| PUT    | `/api/profile`        | Update your profile                          |
| GET    | `/api/matches`        | Your 2-way mutual transfer matches           |
| GET    | `/api/districts`      | List districts                               |
| GET    | `/api/connections`    | Sent and received connection requests        |
| POST   | `/api/connections`    | Send a connection request                    |
| PUT    | `/api/connections/:id`| Accept, reject or withdraw a request         |

Mobile numbers are included in connection responses only after a request is accepted.

---

## Roadmap

- Multiple desired districts, in order of preference
- Email/WhatsApp notifications when a new match or request arrives
- 3-way chain matching (A → B → C → A)
- Profile verification and report/block
- Districts beyond Uttar Pradesh, Hindi interface

## Contributing

Issues and pull requests are welcome. If you are a teacher using the platform and something looks wrong — a missing district, a subject that should be listed — please open an issue.
