<div align="center">

# PlaylistCalc

### YouTube Playlist Duration Calculator

Paste a playlist URL → get total duration, analytics, progress tracking, and PDF export.  
**100% free · No login · Data stays in your browser**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://youtube-playlist-calculator-seven.vercel.app)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

**[Live App](https://youtube-playlist-calculator-seven.vercel.app)** · **[GitHub Repo](https://github.com/subhm2004/YouTube_Playlist_Calculator)**

Built by **Shubham Malik** · [@subhm2004](https://github.com/subhm2004)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Why PlaylistCalc?](#why-playlistcalc)
- [Features (Detailed)](#features-detailed)
- [Screenshots & Demo](#screenshots--demo)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [YouTube API Key Setup](#youtube-api-key-setup)
- [Usage Guide](#usage-guide)
- [Supported URL Formats](#supported-url-formats)
- [Keyboard Shortcuts](#keyboard-shortcuts)
- [Data Storage & Privacy](#data-storage--privacy)
- [IndexedDB Cache](#indexeddb-cache)
- [Project Structure](#project-structure)
- [Component Reference](#component-reference)
- [API Flow (How It Works)](#api-flow-how-it-works)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [API Quota Guide](#api-quota-guide)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

**PlaylistCalc** is a modern web application that analyzes YouTube playlists and answers one simple question:

> **"How long will it take to watch this entire playlist?"**

Beyond total duration, it gives you per-video breakdowns, watch progress tracking, binge analytics, study planning tools, PDF export, and more — all running **client-side** in your browser.

| | |
|---|---|
| **Live Demo** | [youtube-playlist-calculator-seven.vercel.app](https://youtube-playlist-calculator-seven.vercel.app) |
| **Repository** | [github.com/subhm2004/YouTube_Playlist_Calculator](https://github.com/subhm2004/YouTube_Playlist_Calculator) |
| **Languages** | English + Hindi (हिंदी) |
| **Auth required** | None |
| **Cost** | Free & open source (MIT) |

---

## Why PlaylistCalc?

YouTube shows individual video lengths but **never shows total playlist duration**. PlaylistCalc solves that and goes much further.

| User | Use Case |
|------|----------|
| **Students** | Track course playlists, plan lectures per day, estimate finish date |
| **Binge watchers** | Know if a series is a 2-hour binge or a 2-week project |
| **Creators** | Review playlist length, upload timeline, channel breakdown |
| **Researchers** | Compare or merge multiple playlists, export PDF reports |
| **Anyone** | Mark watched videos, pick up where you left off |

**Privacy-first design:** No accounts, no backend database. Progress, favorites, and cache all stay in **your browser**.

---

## Features (Detailed)

### 1. Three Analysis Modes

#### Analyze (Single Playlist)
- Paste any YouTube playlist URL
- Fetches all videos with title, duration, views, channel, publish date
- Shows total duration in `Xd Xh Xm Xs` format
- Detects private/deleted/unavailable videos in playlist

#### Compare (Two Playlists)
- Side-by-side comparison of Playlist A vs Playlist B
- Compares: total duration, video count, total views
- Shows duration difference (which playlist is shorter/longer)
- Highlights the shorter playlist

#### Merge (2–3 Playlists)
- Combine multiple playlists into one view
- **Automatic deduplication** — same video in multiple playlists counted once
- Shows unique video count + combined total duration + total views

---

### 2. Duration & Playback Tools

| Feature | What it does |
|---------|--------------|
| **Total duration** | Sum of all video lengths (days, hours, minutes, seconds) |
| **Playback speed calculator** | Adjust speed (1x → 3x) and see new total time |
| **Duration breakdown** | Bar chart: videos grouped by `< 5 min`, `5–20 min`, `20+ min` |
| **Per-video stats** | Duration, views, channel name, publish date for every video |
| **Remaining duration** | Updates live as you mark videos watched |

---

### 3. Progress Tracking

Track your watch progress per playlist — saved automatically in browser:

- Checkbox on every video → mark as **watched**
- **Progress bar** with percentage (e.g. `42% · 18/43 videos`)
- **Remaining time** recalculates instantly
- **Mark all** / **Reset** buttons
- **Hide watched** toggle — focus only on unwatched videos
- Progress keyed by playlist ID — survives page refresh

---

### 4. Watch Planning

#### Watch Planner
Set how many **hours per day** you can watch:
- Presets: 0.5h, 1h, 1.5h, 2h, 3h per day
- Shows **days needed** to finish
- Shows estimated **finish date**
- Uses remaining time if you've already marked videos watched

#### Study Estimator
Set **lectures per day**:
- Calculates **weeks to finish** the playlist
- Useful for online courses and lecture series

---

### 5. Analytics Dashboard

| Metric | Description |
|--------|-------------|
| **Binge Score** | One sitting ⚡ / Weekend binge 🍿 / 3-day marathon 📺 / 1 week project 📅 / Long haul 🏔️ |
| **Longest Video** | Title, channel, and duration of the longest video |
| **Upload Timeline** | Bar chart of when videos were uploaded (by month) |
| **Channel Breakdown** | Duration split by channel (for multi-creator playlists) |
| **Deleted/Private detection** | Count of unavailable videos in playlist |

---

### 6. Search, Sort & Filter

- **Search** — filter videos by title or channel name
- **Sort** — by duration, title, or publish date (ascending/descending)
- **Duration filter** — All / < 5 min / 5–20 min / 20+ min
- **Virtual scroll** — smooth performance for playlists with 30+ videos

---

### 7. Video Tags

Tag individual videos for personal organization:
- **Important** — mark must-watch videos
- **Skip** — mark videos to skip
- Tags saved per playlist in localStorage

---

### 8. Export & Share

| Action | Output |
|--------|--------|
| **PDF Export** | Full report: playlist info + video table (title, duration, channel) |
| **Copy Summary** | Plain-text stats copied to clipboard |
| **QR Code** | Scan on phone to open playlist on YouTube |
| **Print** | Clean print-friendly layout |
| **Open on YouTube** | Direct link to playlist |

---

### 9. History & Favorites

- **Recent Playlists** — last 8 analyzed playlists, click to reopen instantly
- **Favorites** — star ⭐ any playlist for quick access (up to 20)
- Reopening from history uses **IndexedDB cache** when available (no API call)

---

### 10. IndexedDB Smart Cache

Saves YouTube API quota and loads playlists instantly:

```
First analyze  →  YouTube API fetch  →  save to IndexedDB
Re-analyze     →  load from cache     →  instant, 0 API quota
After 24 hours →  cache expires       →  fresh API fetch
Click Refresh  →  force fresh fetch   →  update cache
```

- Cache TTL: **24 hours**
- Max cached playlists: **30** (oldest auto-removed)
- Cache badge: `Cached · 2h ago`
- **Refresh** button for manual update

---

### 11. UI & UX

- **Dark / Light theme** — toggle in header, saved in browser
- **Hindi / English** — full i18n support, toggle with `हिं` / `EN` button
- **Toast notifications** — success, error, info messages
- **Responsive design** — mobile, tablet, desktop
- **Keyboard shortcuts** — `/` to search, `Esc` to go back
- **Error handling** — clear messages for invalid URL, private playlist, API quota exceeded
- **Custom favicon** — YouTube-style red logo in browser tab

---

## Screenshots & Demo

> Add screenshots to `/docs/screenshots/` and update links below after deploying.

| Landing Page | Results Page | Analytics |
|:---:|:---:|:---:|
| Paste playlist URL | Full video breakdown | Binge score, timeline, channels |
| Analyze / Compare / Merge tabs | Progress tracking | Study estimator |

**Try it live:** [youtube-playlist-calculator-seven.vercel.app](https://youtube-playlist-calculator-seven.vercel.app)

---

## Architecture

```mermaid
flowchart TD
    A[User pastes playlist URL] --> B{IndexedDB cache valid?}
    B -->|Yes, within 24h| C[Load from cache - instant]
    B -->|No / Force refresh| D[YouTube Data API v3]
    D --> E[Fetch playlist metadata]
    D --> F[Fetch all playlist items]
    D --> G[Fetch video details batch]
    E --> H[Build YouTubePlaylist object]
    F --> H
    G --> H
    H --> I[Save to IndexedDB cache]
    H --> J[Save to recent history]
    C --> K[Render PlaylistResults]
    I --> K
    K --> L[Progress / Tags / Analytics / Export]
    L --> M[(localStorage)]
    L --> N[(IndexedDB)]
```

**State management:** React `useState` in `App.tsx` (no Redux). View routing via discriminated union:

```typescript
type ViewState =
  | { type: 'landing' }
  | { type: 'loading' }
  | { type: 'error'; message: string }
  | { type: 'analyze'; playlist: YouTubePlaylist; url: string }
  | { type: 'compare'; playlists: [YouTubePlaylist, YouTubePlaylist] }
  | { type: 'merge'; result: MergedPlaylistResult }
```

---

## Tech Stack

| Category | Technology | Purpose |
|----------|------------|---------|
| **UI Framework** | React 18 | Component-based UI |
| **Language** | TypeScript 5 | Type safety |
| **Build Tool** | Vite 5 | Fast dev server & bundling |
| **Styling** | Tailwind CSS 3 | Utility-first CSS |
| **Icons** | Lucide React | Consistent icon set |
| **PDF** | jsPDF + jspdf-autotable | PDF report generation |
| **QR Code** | qrcode | QR code generation |
| **API** | YouTube Data API v3 | Playlist & video data |
| **Browser Storage** | localStorage | Progress, history, favorites, tags |
| **Browser Storage** | IndexedDB | Playlist data cache |
| **Fonts** | DM Sans, JetBrains Mono | UI + monospace durations |
| **Linting** | ESLint 9 | Code quality |

---

## Getting Started

### Prerequisites

| Requirement | Version |
|-------------|---------|
| Node.js | v18+ recommended |
| npm or yarn | Latest |
| YouTube Data API v3 key | Required |

### Step-by-step Installation

```bash
# 1. Clone the repository
git clone https://github.com/subhm2004/YouTube_Playlist_Calculator.git

# 2. Enter project directory
cd YouTube_Playlist_Calculator

# 3. Install dependencies
npm install

# 4. Create environment file
cp .env.example .env

# 5. Add your YouTube API key to .env
#    VITE_YOUTUBE_API_KEY=your_key_here

# 6. Start development server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Production Build

```bash
npm run build      # Build to dist/
npm run preview    # Preview production build locally
```

---

## Environment Variables

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `VITE_YOUTUBE_API_KEY` | ✅ Yes | YouTube Data API v3 key | `AIzaSy...` |

**File:** `.env` (local only — never commit)

```env
VITE_YOUTUBE_API_KEY=your_youtube_api_key_here
```

**Template:** `.env.example` is tracked in Git as a reference.

---

## YouTube API Key Setup

### Step 1 — Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click **Select a project** → **New Project**
3. Name it (e.g. `PlaylistCalc`) → **Create**

### Step 2 — Enable YouTube Data API v3

1. Go to **APIs & Services** → **Library**
2. Search **"YouTube Data API v3"**
3. Click **Enable**

### Step 3 — Create API Key

1. Go to **APIs & Services** → **Credentials**
2. Click **Create Credentials** → **API key**
3. Copy the generated key
4. Paste into `.env`:

```env
VITE_YOUTUBE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

### Step 4 — Restrict Key (Recommended for production)

Click **Edit API key** and set:

**Application restrictions:**
- Type: HTTP referrers
- Add referrers:
  ```
  http://localhost:5173/*
  https://youtube-playlist-calculator-seven.vercel.app/*
  https://your-custom-domain.com/*
  ```

**API restrictions:**
- Restrict key → Select **YouTube Data API v3** only

> ⚠️ Never commit `.env` to Git. It is in `.gitignore`.

---

## Usage Guide

### Analyze a Playlist

1. Open app → **Analyze** tab (default)
2. Paste playlist URL:
   ```
   https://www.youtube.com/playlist?list=PLrAXtmRdnEQy6nuLMH8kZNzH8kZNzH8kZ
   ```
3. Click **Calculate duration**
4. Explore results:
   - Mark videos watched ✓
   - Set playback speed
   - Use watch planner
   - Export PDF
   - Star as favorite ⭐

### Compare Two Playlists

1. Click **Compare** tab
2. Enter Playlist A URL and Playlist B URL
3. Click **Compare playlists**
4. View side-by-side stats and duration difference

### Merge Playlists

1. Click **Merge** tab
2. Add 2–3 playlist URLs (click **Add playlist** for third)
3. Click **Merge playlists**
4. View combined unique videos and total duration

### Track Watch Progress

```
1. Analyze a playlist
2. Check ✓ next to watched videos
3. Progress bar updates automatically
4. "Remaining" duration decreases
5. Close browser → reopen → progress is saved
6. Toggle "Hide watched" to see only unwatched videos
```

### Use Cache & Refresh

- **Cached badge** appears when data loaded from IndexedDB
- Click **Refresh** to fetch latest data from YouTube
- Useful when new videos were added to the playlist

### Change Language

Click **हिं** (for Hindi) or **EN** (for English) in the top navigation bar.

### Toggle Theme

Click the **Sun/Moon** icon in the header to switch dark/light mode.

---

## Supported URL Formats

PlaylistCalc accepts any YouTube URL containing `list=`:

```
✅ https://www.youtube.com/playlist?list=PLxxxxxxxx
✅ https://youtube.com/playlist?list=PLxxxxxxxx
✅ https://www.youtube.com/watch?v=VIDEO_ID&list=PLxxxxxxxx
✅ https://youtu.be/VIDEO_ID?list=PLxxxxxxxx

❌ https://www.youtube.com/watch?v=VIDEO_ID        (no list= param)
❌ https://www.youtube.com/channel/UCxxxx           (channel, not playlist)
```

---

## Keyboard Shortcuts

| Shortcut | Action | Context |
|----------|--------|---------|
| `/` | Focus video search box | Results page (when not in input) |
| `Esc` | Go back to home | Results page |

---

## Data Storage & Privacy

All data stays **local in your browser**. Nothing is sent to any backend server.

### localStorage Keys

| Key | Data | Limit |
|-----|------|-------|
| `playlistcalc_history` | Recent analyzed playlists | Last 8 |
| `playlistcalc_favorites` | Starred playlists | Last 20 |
| `playlistcalc_progress_{id}` | Watched video IDs per playlist | Unlimited playlists |
| `playlistcalc_tags_{id}` | Video tags (important/skip) per playlist | Unlimited playlists |
| `playlistcalc_lang` | Language preference (`en` / `hi`) | — |
| Theme preference | Dark/light mode | — |

### IndexedDB

| Database | Store | Data | TTL |
|----------|-------|------|-----|
| `playlistcalc` | `playlists` | Full playlist + all videos | 24 hours |

### What leaves your browser?

Only requests to **Google YouTube Data API v3** when:
- Analyzing a new playlist (not in cache)
- Clicking **Refresh** to force update
- Cache expired (> 24 hours)

**No analytics, no tracking, no user accounts.**

---

## IndexedDB Cache

Detailed cache behavior in `src/services/playlistCache.ts`:

```typescript
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;  // 24 hours
const MAX_ENTRIES = 30;                        // max cached playlists
```

**Cache flow:**

| Scenario | Behavior |
|----------|----------|
| First time analyzing playlist | API fetch → save to IndexedDB |
| Re-analyze within 24h | Instant load from cache, toast: "Loaded from cache" |
| Re-analyze after 24h | Cache expired → fresh API fetch |
| Click Refresh button | Force API fetch → update cache |
| 31st playlist cached | Oldest entry auto-deleted |

**Quota savings example:**

```
100-video playlist = ~7 API units
Analyze 10 times/day without cache = ~70 units/day
With cache (same playlist) = ~7 units/day (90% saved)
```

---

## Project Structure

```
YouTube_Playlist_Calculator/
│
├── public/
│   └── favicon.svg                 # App favicon
│
├── src/
│   ├── components/
│   │   ├── Header.tsx              # Navbar: logo, theme, language, GitHub
│   │   ├── LandingHero.tsx         # Hero title + subtitle
│   │   ├── LandingPanel.tsx        # Tab container + input card
│   │   ├── ModeTabs.tsx            # Analyze / Compare / Merge tabs
│   │   ├── PlaylistInput.tsx       # Single URL input (Analyze mode)
│   │   ├── MultiUrlInput.tsx       # Two URL inputs (Compare mode)
│   │   ├── MergeUrlInput.tsx       # 2-3 URL inputs (Merge mode)
│   │   ├── PlaylistResults.tsx     # Main results page
│   │   ├── CompareResults.tsx      # Compare mode results
│   │   ├── MergeResults.tsx        # Merge mode results
│   │   ├── PlaylistAnalytics.tsx   # Binge score, timeline, channels
│   │   ├── WatchPlanner.tsx        # Hours/day → finish date
│   │   ├── SpeedCalculator.tsx     # Playback speed adjuster
│   │   ├── DurationBreakdown.tsx   # Duration bucket chart
│   │   ├── ProgressBar.tsx         # Watch progress bar + checkboxes
│   │   ├── VirtualVideoList.tsx    # Virtual scroll for large lists
│   │   ├── QRCodeModal.tsx         # QR code popup
│   │   ├── RecentHistory.tsx       # Recent playlists list
│   │   ├── FavoritesList.tsx       # Favorites list
│   │   ├── LoadingState.tsx        # Loading spinner
│   │   └── ErrorState.tsx          # Error message + retry
│   │
│   ├── contexts/
│   │   ├── ThemeContext.tsx        # Dark/light theme provider
│   │   ├── LanguageContext.tsx     # i18n provider (en/hi)
│   │   └── ToastContext.tsx        # Toast notification provider
│   │
│   ├── hooks/
│   │   ├── usePlaylistProgress.ts  # Watch progress state
│   │   ├── useVideoTags.ts         # Video tag state
│   │   └── useKeyboardShortcuts.ts # / and Esc shortcuts
│   │
│   ├── i18n/
│   │   └── translations.ts         # English + Hindi strings
│   │
│   ├── services/
│   │   ├── youtube.ts              # YouTube API calls + parsing
│   │   ├── playlistCache.ts        # IndexedDB cache layer
│   │   ├── storage.ts              # localStorage helpers
│   │   ├── pdfExport.ts            # PDF generation
│   │   └── excelExport.ts          # Excel export (utility, not in UI)
│   │
│   ├── types/
│   │   └── youtube.ts              # TypeScript interfaces
│   │
│   ├── utils/
│   │   ├── analytics.ts            # Binge score, timeline, channels
│   │   └── playlistStats.ts        # Stats, filters, summary text
│   │
│   ├── App.tsx                     # Root component + view routing
│   ├── main.tsx                    # React entry point
│   ├── index.css                   # Global styles + Tailwind
│   └── vite-env.d.ts
│
├── .env.example                    # Environment template (safe to commit)
├── .gitignore                      # Ignores .env, node_modules, dist
├── index.html                      # HTML entry + meta tags
├── package.json
├── tailwind.config.js              # Tailwind theme (yt-red colors)
├── vite.config.ts
├── tsconfig.json
└── README.md
```

---

## Component Reference

| Component | Props / Role |
|-----------|-------------|
| `App.tsx` | Root state machine: landing → loading → results/error |
| `PlaylistResults` | Full analyze results: stats, videos, export, progress |
| `PlaylistAnalytics` | Binge score, upload timeline, channel breakdown |
| `WatchPlanner` | Hours/day slider → days needed + finish date |
| `SpeedCalculator` | Playback speed → adjusted total duration |
| `VirtualVideoList` | Renders only visible rows for 30+ video playlists |
| `ProgressBar` | Watched count, percentage, mark all/reset |
| `playlistCache.ts` | IndexedDB get/set/delete with 24h TTL |
| `youtube.ts` | `fetchPlaylistInfo`, `fetchMultiplePlaylists`, `mergePlaylists` |
| `storage.ts` | History, favorites, progress, tags in localStorage |

---

## API Flow (How It Works)

When you analyze a playlist, the app makes these YouTube API calls:

```
1. GET /playlists?part=snippet,contentDetails&id={playlistId}
   → Playlist title, thumbnail, channel, item count

2. GET /playlistItems?part=snippet&playlistId={id}&maxResults=50
   → Paginated list of all video IDs in playlist
   → Repeated until no nextPageToken

3. GET /videos?part=snippet,contentDetails,statistics&id={ids}
   → Video title, duration, views, channel, publish date
   → Batched in groups of 50
```

**Duration parsing** — YouTube returns ISO 8601 duration (`PT1H2M3S`):

```typescript
// PT1H2M3S → 3723 seconds
parseDuration("PT1H2M3S") // → 3723
formatDuration(3723)       // → "1:02:03"
```

**Error handling:**

| Error | User sees |
|-------|-----------|
| Invalid URL | "Enter a valid YouTube playlist URL" |
| Private/not found | "Playlist not found or is private" |
| API quota exceeded | "YouTube API quota exceeded. Try again after midnight Pacific Time." |
| Network error | "Network error. Check your connection." |

---

## Available Scripts

```bash
npm run dev       # Start dev server at http://localhost:5173
npm run build     # Production build → dist/
npm run preview   # Preview production build locally
npm run lint      # Run ESLint
```

---

## Deployment

### Vercel (Recommended — already deployed)

1. Push code to GitHub:
   ```bash
   git add .
   git commit -m "Your commit message"
   git push origin main
   ```

2. Go to [vercel.com](https://vercel.com) → **Import Project** → select repo

3. Add environment variable:
   ```
   VITE_YOUTUBE_API_KEY = your_api_key
   ```

4. Deploy — Vercel auto-detects Vite:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`

5. Restrict API key referrer to your Vercel URL in Google Cloud Console

**Live URL:** [youtube-playlist-calculator-seven.vercel.app](https://youtube-playlist-calculator-seven.vercel.app)

### Netlify

```bash
npm run build
# Deploy dist/ folder
# Set env: VITE_YOUTUBE_API_KEY
```

Build settings:
- Build command: `npm run build`
- Publish directory: `dist`

### GitHub Pages

Add to `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/YouTube_Playlist_Calculator/',
  // ...
});
```

Then use GitHub Actions or manual deploy of `dist/`.

---

## Troubleshooting

### "Failed to fetch data. Check your API key"

- Verify `.env` file exists with `VITE_YOUTUBE_API_KEY=...`
- Restart dev server after adding `.env` (`npm run dev`)
- Check API key is valid in Google Cloud Console
- Ensure YouTube Data API v3 is **enabled**

### "YouTube API quota exceeded"

- Default free quota: 10,000 units/day
- Quota resets at **midnight Pacific Time**
- Use **IndexedDB cache** — re-analyze same playlist without API call
- Avoid clicking Refresh repeatedly

### "Playlist not found or is private"

- Playlist must be **public** or **unlisted**
- URL must contain `list=PL...` parameter
- Check playlist wasn't deleted

### App shows blank page after deploy

- Ensure `VITE_YOUTUBE_API_KEY` is set in deployment environment variables
- Rebuild after adding env vars
- Check browser console for errors

### Cache showing stale data

- Click **Refresh** button on results page
- Or wait 24 hours for cache to auto-expire

### Git push rejected

```bash
# If remote has old commits and you want to replace:
git push origin main --force

# If you want to keep old commits:
git pull origin main --allow-unrelated-histories
git push origin main
```

---

## API Quota Guide

YouTube Data API v3 free tier: **10,000 units/day**

| API Call | Cost (units) | Notes |
|----------|-------------|-------|
| `playlists.list` | 1 | Once per playlist |
| `playlistItems.list` | 1 | Per 50 videos |
| `videos.list` | 1 | Per 50 videos |

**Examples:**

| Playlist size | API units (first fetch) | With cache (re-fetch) |
|---------------|------------------------|----------------------|
| 20 videos | ~3 units | 0 units |
| 100 videos | ~5 units | 0 units |
| 500 videos | ~21 units | 0 units |
| 1000 videos | ~41 units | 0 units |

**Daily capacity (approx, without cache):**
- ~200 playlists of 100 videos each
- With cache: essentially unlimited re-views of same playlists

---

## Roadmap

Future improvements planned:

- [ ] Serverless API proxy (hide API key from client)
- [ ] PWA — install as mobile app
- [ ] Resume on YouTube — open next unwatched video
- [ ] Playlist split — divide into daily study groups
- [ ] Share summary via WhatsApp/Twitter
- [ ] More languages (Punjabi, Tamil, etc.)
- [ ] OG preview image for social sharing
- [ ] Channel uploads analyzer

---

## Contributing

Contributions are welcome! 🎉

```bash
# 1. Fork the repo
# 2. Clone your fork
git clone https://github.com/YOUR_USERNAME/YouTube_Playlist_Calculator.git

# 3. Create feature branch
git checkout -b feature/amazing-feature

# 4. Make changes, then commit
git add .
git commit -m "Add amazing feature"

# 5. Push and open Pull Request
git push origin feature/amazing-feature
```

**Guidelines:**
- Use TypeScript for all new code
- Follow existing Tailwind + component patterns
- Add i18n strings for both `en` and `hi` in `translations.ts`
- Keep PRs focused on one feature/fix
- Test with `npm run build` before submitting

---

## License

This project is licensed under the **MIT License** — see [LICENSE](LICENSE) for details.

Free to use, modify, and distribute.

---

## Author

<table>
  <tr>
    <td>
      <strong>Shubham Malik</strong><br/>
      Full-stack developer · Open source enthusiast<br/><br/>
      🌐 GitHub: <a href="https://github.com/subhm2004">@subhm2004</a><br/>
      📦 Project: <a href="https://github.com/subhm2004/YouTube_Playlist_Calculator">YouTube_Playlist_Calculator</a><br/>
      🚀 Live: <a href="https://youtube-playlist-calculator-seven.vercel.app">youtube-playlist-calculator-seven.vercel.app</a>
    </td>
  </tr>
</table>

---

<div align="center">

**If this project helped you, give it a ⭐ on GitHub!**

Made with ❤️ for anyone who ever asked *"how long is this playlist?"*

[⬆ Back to top](#playlistcalc--youtube-playlist-duration-calculator)

</div>
