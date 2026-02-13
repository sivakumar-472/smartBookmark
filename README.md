# Smart Bookmark App

A private realtime bookmark manager built using Next.js and Supabase.

## 🚀 Live Demo

(Add your Vercel URL after deployment)

## ✨ Features

* Google OAuth Login (no email/password)
* Add bookmarks (URL + title)
* Private bookmarks per user
* Real-time updates across tabs
* Delete bookmarks
* Deployed on Vercel

## 🛠 Tech Stack

* Next.js 14 (App Router)
* Supabase Auth & Database
* Tailwind CSS

## ⚙️ Local Setup

```bash
git clone <repo-url>
npm install
npm run dev
```

## 📦 Environment Variables

Create `.env.local`

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## 🧩 Challenges Faced

* OAuth redirect configuration
* Tailwind setup issues
* Realtime sync handling
* Supabase RLS configuration

## 📄 License

This project is built for technical assessment purposes.
