# Felistus TV — Setup & Deployment Guide

A Next.js website with Sanity CMS for managing videos, headlines, bio, and social links.

---

## Quick Start (5 minutes)

### 1. Install dependencies

```bash
cd felistus-tv
npm install
```

### 2. Create a Sanity project

1. Go to [sanity.io/manage](https://www.sanity.io/manage) and sign up (free)
2. Click **"Create new project"**
3. Name it `felistus-tv`
4. Choose dataset: `production`
5. Copy your **Project ID** from the dashboard

### 3. Set up environment variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and fill in:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
SANITY_API_READ_TOKEN=your_token
SANITY_REVALIDATE_SECRET=any-random-string-here
```

**To get the API token:**
- Sanity dashboard → Your project → Settings → API → Tokens
- Click "Add API Token"
- Name: `nextjs-read`
- Permissions: **Viewer**
- Copy the token

### 4. Configure CORS

In Sanity dashboard → Settings → API → CORS Origins:
- Add `http://localhost:3000` (for development)
- Add your production domain later (e.g. `https://felistustv.vercel.app`)

### 5. Run the project

```bash
npm run dev
```

- **Website:** http://localhost:3000
- **Content Studio:** http://localhost:3000/studio

---

## Adding Content

### First-time setup

1. Go to http://localhost:3000/studio
2. Log in with your Sanity account

### Site Info & Contact (do this first!)

1. Click **"Site Info & Contact"** in the left sidebar
2. Fill in:
   - Journalist Name: `Felistus`
   - Bio: Write or paste the full about text
   - Photo: Upload a professional photo
   - YouTube Channel URL: `https://www.youtube.com/@FelistusTV`
   - Email: Contact email
   - Location: `Lusaka, Zambia`
   - Social Links: Add each platform (YouTube, Facebook, Instagram, etc.)
3. Click **Publish**

### Adding Videos

1. Click **"Videos"** in the sidebar
2. Click the **+** button
3. Fill in:
   - Title: Video title
   - Category: Select from dropdown
   - YouTube URL: Full URL like `https://www.youtube.com/watch?v=abc123`
   - YouTube ID: Just the ID part (e.g. `abc123`)
   - Duration: e.g. `12:34`
   - Published At: Date
   - Featured: Toggle ON for the hero section spotlight
4. Click **Publish**

**Tip:** YouTube thumbnails load automatically from the video ID. You only need to upload a custom thumbnail if you want a different image.

### Managing Breaking Headlines

1. Click **"Breaking Headlines"**
2. Add headlines with:
   - Text: The headline (e.g. "New infrastructure bill passes parliament")
   - Category: Optional prefix tag
   - Order: Lower = appears first
   - Active: Toggle off to hide without deleting

---

## Project Structure

```
felistus-tv/
├── sanity/
│   └── schemas/          # CMS content schemas
│       ├── video.ts      # Video entries
│       ├── siteInfo.ts   # Bio, contact, socials
│       └── headline.ts   # Breaking news ticker
├── src/
│   ├── app/
│   │   ├── (site)/       # Main website routes
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx  # Homepage (server component)
│   │   ├── studio/       # Sanity Studio (CMS admin)
│   │   └── api/
│   │       └── revalidate/ # Webhook for content updates
│   ├── components/       # UI components
│   │   ├── Navbar.tsx
│   │   ├── TickerBar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Videos.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   └── Reveal.tsx    # Scroll animation wrapper
│   ├── lib/
│   │   ├── sanity.client.ts   # Sanity client config
│   │   ├── sanity.queries.ts  # GROQ queries
│   │   └── types.ts           # TypeScript types
│   └── styles/
│       └── globals.css
├── sanity.config.ts      # Sanity Studio config
├── .env.local.example    # Environment template
├── next.config.js
├── tailwind.config.js
└── package.json
```

---

## Deployment (Vercel — free tier)

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit - Felistus TV"
git remote add origin https://github.com/your-username/felistus-tv.git
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign up with GitHub
2. Click **"Import Project"** → select your repo
3. Add environment variables (same as `.env.local`)
4. Click **Deploy**

### 3. Set up auto-revalidation (optional but recommended)

This makes the website update automatically when content is changed in the CMS:

1. Sanity dashboard → Settings → API → Webhooks
2. Add webhook:
   - Name: `Revalidate site`
   - URL: `https://your-site.vercel.app/api/revalidate?secret=your_secret_here`
   - Trigger on: Create, Update, Delete
   - Filter: Leave empty (all types)
3. Now when Felistus edits content in the Studio, the site updates within seconds!

### 4. Update CORS for production

Sanity dashboard → Settings → API → CORS:
- Add `https://your-site.vercel.app`

---

## Costs

| Service | Free Tier | Paid starts at |
|---------|-----------|----------------|
| Sanity  | 10K API requests/mo, 500K CDN, 1GB assets | $15/mo |
| Vercel  | 100GB bandwidth, unlimited deploys | $20/mo |
| **Total** | **$0/month** | — |

For a journalist's website, the free tiers should be more than enough for the first year or more.

---

## Need Help?

- Sanity docs: https://www.sanity.io/docs
- Next.js docs: https://nextjs.org/docs
- Tailwind docs: https://tailwindcss.com/docs
