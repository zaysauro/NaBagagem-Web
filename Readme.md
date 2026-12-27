<div align="center">

# 🧳 NaBagagem

### Plan your trips, map every stop, and share the journey.

The web version of **NaBagagem**, a travel planner and social travel journal, rebuilt from the original iOS app.

[![Live](https://img.shields.io/badge/▶_Open_the_app-nabagagemweb.vercel.app-0EA5E9?style=for-the-badge)](https://nabagagemweb.vercel.app)

[![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](tsconfig.json)
[![Tailwind](https://img.shields.io/badge/Tailwind-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Supabase](https://img.shields.io/badge/Supabase-Auth_·_Postgres_·_Storage-3ECF8E?style=flat-square&logo=supabase&logoColor=white)](supabase/migrations)
[![PWA](https://img.shields.io/badge/PWA-installable-5A0FC8?style=flat-square&logo=pwa)](public/manifest.webmanifest)

</div>

---

## ✨ What's inside

- ✈️ **Trips:** create trips, add events and stops to each one, and import existing itineraries
- 🗺️ **Interactive map:** geocoding, places and routes between stops
- 💱 **Currency conversion** for your destinations
- 🌍 **Discover:** find places and inspiration
- 📰 **Social feed:** posts, photos, likes, comments and bookmarks
- 👤 **Public profiles** (`/perfil/[username]`) and shareable trip links
- 🔎 **Search** and ⭐ **Favorites**
- ⚙️ **Settings:** profile editing and notification preferences
- 📲 **Installable PWA** with a service worker

## 🧱 Architecture

- **Next.js App Router + TypeScript**, with **Supabase SSR** for secure auth
- **Postgres with Row Level Security**, managed by SQL migrations in `supabase/migrations`
- **Supabase Storage** for images, **Vercel** for deploys
- API routes for trips, feed, places, geocoding, routing, currency and discovery

> This is a web rebuild of the product. The Swift code of the original iOS app is used as a functional and visual reference, not converted line by line.

## 🚀 Run locally

```bash
cp .env.example .env.local   # add your Supabase project credentials
npm install
npm run dev
```

<div align="center">

**Travel lover? ⭐ Star NaBagagem and pack it for your next trip.**

</div>
