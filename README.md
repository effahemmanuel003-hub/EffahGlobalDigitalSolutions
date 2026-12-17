# Effah Global Digital Solutions

Personal business website for **Emmanuel Effah Sakyi** (DBA **Effah Global Digital Solutions**),
rebuilt as a dynamic React app with an admin dashboard, a backend, and an 80mm thermal
receipt/quote generator.

## Stack

| Layer      | Technology                                            |
| ---------- | ----------------------------------------------------- |
| Frontend   | React + Vite + Tailwind CSS + React Router            |
| Backend    | Express + Prisma                                      |
| Database   | Supabase (PostgreSQL)                                 |
| Email      | Resend (free tier)                                    |
| WhatsApp   | TextMeBot (optional, ~$1/mo)                          |
| Hosting    | Cloudflare Pages (frontend) + Render (backend)        |

## Project structure

```
EffahGlobalDigitalSolutions/
├── frontend/            # React app (landing page + admin dashboard)
│   ├── public/          # logo.svg + portfolio images
│   └── src/
│       ├── components/  # landing page sections
│       ├── pages/       # Home + admin login + dashboard
│       ├── admin/       # Inbox, Documents, Receipt/Quote, Portfolio, Content, Workers, Settings
│       ├── context/     # auth
│       └── lib/         # api, constants, receipt (80mm print)
└── backend/             # Express + Prisma API
    ├── prisma/schema.prisma
    └── src/
        ├── routes/      # auth, messages, portfolio, content, workers, settings, documents
        └── lib/         # prisma, auth, email, whatsapp
```

## Features

- **Landing page** — identical design to the original static site (navy/gold/teal theme).
- **Admin dashboard** (the `⋮` menu → Admin Login):
  - **Inbox** — messages and project inquiries, reply on WhatsApp.
  - **Documents** — receipts and quotes (80mm thermal print via Xprinter XP-80).
  - **Portfolio** — add/edit/remove projects.
  - **Content** — edit services, values, and process steps.
  - **Workers** — staff accounts (Admin vs Worker roles).
  - **Settings** — business info, receipt config, notifications.
- **Receipt & Quote generator** — live 80mm preview + print.
- **Roles** — Admin (full control) vs Worker (customer-facing only).

## Local setup

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env        # fill in DATABASE_URL, JWT_SECRET, RESEND_API_KEY
npx prisma generate
npx prisma db push          # create tables in Supabase
npm run seed                # create admin + business settings + projects
npm run dev                 # http://localhost:4000
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env        # VITE_API_URL=http://localhost:4000/api
npm run dev                 # http://localhost:5173
```

Default admin login: **`admin`** / password from `ADMIN_PASSWORD` (default `change-me-now`).

## Database (Supabase)

1. Create a project at [supabase.com](https://supabase.com).
2. Copy the connection string from **Settings → Database → Connection string** and put it
   in `backend/.env` as `DATABASE_URL`.

## Email (Resend)

1. Sign up at [resend.com](https://resend.com) (free tier = 100 emails/day).
2. Create an API key and set `RESEND_API_KEY` in `backend/.env`.
3. Until you verify a domain, use `EMAIL_FROM="Effah Global <onboarding@resend.dev>"`.

## Deployment

### Frontend → Cloudflare Pages

1. Build settings: framework **Vite**, build command `npm run build`, output `dist`,
   root directory `frontend`.
2. Set the environment variable `VITE_API_URL` to your Render backend URL.

### Backend → Render

Use the included `render.yaml` (Blueprint), or create a **Web Service**:
- Root directory: `backend`
- Build command: `npm install && npx prisma generate`
- Start command: `npm start`
- Add env vars: `DATABASE_URL`, `JWT_SECRET`, `RESEND_API_KEY`, `EMAIL_FROM`, `NOTIFY_EMAIL`, `ADMIN_PASSWORD`.
- After first deploy, run `npm run seed` (or set it up as a one-off job).

## Receipt / quote printing (80mm)

1. Open **Documents → New Receipt** (or **New Quote**).
2. Fill in the items, discount, tax, and amount paid.
3. Click **Print** — the browser opens an 80mm print dialog.
4. Choose your **Xprinter XP-80** and set paper width to **80mm**.

The receipt header uses: `Emmanuel Effah Sakyi` / `DBA: Effah Global Digital Solutions` /
`Tafo, Kintampo` / phone + WhatsApp + email (editable in Settings).
