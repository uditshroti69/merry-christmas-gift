# Merry Christmas Gift

A cute sticker-style Christmas gift site. Open the gift, answer three tiny questions, and get a personalized wish card.

**Live:** https://merrychristmas.uditshroti.in

## Features

- Tap the gift and the lid pops open with confetti
- Add a name first to personalize the wish
- Three playful questions: how nice you were, your Christmas mood, and your biggest wish
- Personalized wish card woven from your answers, with snowman and reindeer stickers
- Pick-a-gift surprise coupon
- Copy-the-wish button to send it to someone

## Tech stack

- Next.js 14 (App Router)
- React 18 + TypeScript
- Tailwind CSS

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Project structure

```text
app/            Layout, page and global styles
components/     React components (AppShell boots the app)
lib/            App markup and client logic
public/         Static assets
```

## Deploy

Hosted on Vercel, connected to this GitHub repository. Every push to `main` deploys automatically.

Made by [Udit Shroti](https://uditshroti.in).
