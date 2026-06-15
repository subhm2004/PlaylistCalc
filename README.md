# PlaylistCalc — YouTube Playlist Duration Calculator

A free, fast, and feature-rich web app to analyze YouTube playlists. Paste a playlist URL and instantly get total duration, video breakdown, watch progress, analytics, and export options — all in your browser with no login required.

**Live demo:** [youtube-playlist-calculator-seven.vercel.app](https://youtube-playlist-calculator-seven.vercel.app)

**Repository:** [github.com/subhm2004/YouTube_Playlist_Calculator](https://github.com/subhm2004/YouTube_Playlist_Calculator)

---

## Table of Contents

- [Why PlaylistCalc?](#why-playlistcalc)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [YouTube API Key Setup](#youtube-api-key-setup)
- [Usage Guide](#usage-guide)
- [Keyboard Shortcuts](#keyboard-shortcuts)
- [Data & Privacy](#data--privacy)
- [Project Structure](#project-structure)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)
- [API Quota Notes](#api-quota-notes)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)

---

## Why PlaylistCalc?

YouTube shows individual video lengths but not a clear total for an entire playlist. PlaylistCalc fills that gap — especially useful for:

- **Students** tracking course playlists and study schedules
- **Binge watchers** estimating how long a series will take
- **Creators** reviewing playlist length and upload patterns
- **Anyone** comparing or combining multiple playlists

Everything runs client-side. Your watch progress, favorites, and history stay in your browser — nothing is sent to a backend server.

---

## Features

### Core Modes

| Mode | Description |
|------|-------------|
| **Analyze** | Paste one playlist URL → full breakdown of every video |
| **Compare** | Side-by-side comparison of two playlists (duration, videos, views) |
| **Merge** | Combine 2–3 playlists → unique video count + combined duration |

### Duration & Playback

- Total playlist duration (days, hours, minutes, seconds)
- **Playback speed calculator** — see adjusted time at 1.25x, 1.5x, 2x, etc.
- **Duration breakdown** — videos grouped by length (< 5 min, 5–20 min, 20+ min)
- Per-video duration, views, channel, and publish date

### Progress Tracking

- Mark videos as watched (checkbox per video)
- Progress bar with percentage complete
- **Remaining duration** updates as you mark videos
- Mark all / reset progress
- Hide watched videos filter
- Progress saved in `localStorage` per playlist

### Watch Planning

- **Watch planner** — set hours per day → see days needed and estimated finish date
- **Study estimator** — lectures per day → weeks to finish
- Works with remaining time when progress is tracked

### Analytics

- **Binge score** — how marathon-worthy the playlist is
- **Longest video** highlight
- **Upload timeline** — when videos were published
- **Channel breakdown** — duration split by channel (multi-channel playlists)
- Unavailable/deleted video detection

### Search, Sort & Filter

- Search videos by title or channel
- Sort by duration, title, or publish date (asc/desc)
- Filter by duration bucket (< 5 min / 5–20 min / 20+ min)
- Virtual scroll for playlists with 30+ videos

### Video Tags

- Tag videos as **Important** or **Skip**
- Tags persist per playlist in browser storage

### Export & Share

- **PDF export** — playlist summary + full video table
- **Copy summary** — plain-text stats to clipboard
- **QR code** — scan to open playlist on phone
- **Print view** — clean printable layout

### History & Favorites

- **Recent playlists** — last 8 analyzed playlists, one-click reopen
- **Favorites** — star playlists for quick access
- Reopening from history uses cache when available (instant load)

### IndexedDB Cache

- First analyze → data fetched from YouTube API and cached locally
- Re-analyze same playlist within **24 hours** → instant load, **no API quota used**
- Cache badge shows age (e.g. "Cached · 2h ago")
- **Refresh** button to force fresh fetch from YouTube
- Max 30 playlists cached; oldest entries auto-removed

### UI & UX

- Clean, minimal dark/light theme
- **Hindi / English** language toggle
- Toast notifications for actions and errors
- Responsive — works on mobile and desktop
- Keyboard shortcuts (`/` search, `Esc` back)
- API quota exceeded → clear error message with retry

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React 18 + TypeScript |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| Icons | Lucide React |
| PDF export | jsPDF + jspdf-autotable |
| QR codes | qrcode |
| API | YouTube Data API v3 |
| Storage | localStorage + IndexedDB |
| Fonts | DM Sans, JetBrains Mono |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+ (v14+ may work)
- npm or yarn
- A YouTube Data API v3 key (see below)

### Installation

```bash
# Clone the repository
git clone https://github.com/subhm2004/YouTube_Playlist_Calculator.git

# Enter project directory
cd YouTube_Playlist_Calculator

# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Add your API key to .env (see next section)
# Then start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
npm run preview   # preview production build locally
```

Output goes to the `dist/` folder.

---

## YouTube API Key Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a project (or select an existing one)
3. Enable **YouTube Data API v3**:
   - APIs & Services → Library → search "YouTube Data API v3" → Enable
4. Create credentials:
   - APIs & Services → Credentials → Create Credentials → **API key**
5. Copy the key into your `.env` file:

```env
VITE_YOUTUBE_API_KEY=your_actual_api_key_here
```

> **Important:** Never commit `.env` to Git. It is already listed in `.gitignore`. Only `.env.example` is tracked.

### Optional: Restrict your API key

In Google Cloud Console, restrict the key to:
- **API restrictions:** YouTube Data API v3 only
- **Application restrictions:** HTTP referrers (add your domain, e.g. `localhost:5173/*` and your Vercel URL)

---

## Usage Guide

### Analyze a playlist

1. Open the app → **Analyze** tab (default)
2. Paste a YouTube playlist URL (must contain `list=`)
   - Example: `https://www.youtube.com/playlist?list=PLxxxxxxxx`
3. Click **Calculate duration**
4. Browse stats, mark watched videos, export PDF, etc.

### Compare two playlists

1. Switch to **Compare** tab
2. Paste URL for Playlist A and Playlist B
3. Click **Compare playlists**
4. View side-by-side duration, video count, and difference

### Merge playlists

1. Switch to **Merge** tab
2. Add 2–3 playlist URLs
3. Click **Merge playlists**
4. See unique video count and combined total duration (duplicates removed)

### Track progress

- Check the box next to any video to mark it watched
- Progress bar and "remaining" duration update automatically
- Use **Hide watched** to focus on what's left
- Progress is saved per playlist ID in your browser

### Refresh cached data

If you see a **Cached** badge, data was loaded from IndexedDB. Click **Refresh** to fetch the latest version from YouTube (e.g. if new videos were added to the playlist).

---

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `/` | Focus video search box |
| `Esc` | Go back to home / new playlist |

---

## Data & Privacy

All user data stays **local in your browser**:

| Data | Storage | Scope |
|------|---------|-------|
| Watch progress | localStorage | Per playlist |
| Video tags | localStorage | Per playlist |
| Recent history | localStorage | Last 8 playlists |
| Favorites | localStorage | Starred playlists |
| Playlist cache | IndexedDB | Up to 30 playlists, 24h TTL |
| Theme & language | localStorage | App preferences |

No accounts, no server-side database, no tracking. The only external request is to the **YouTube Data API** when fetching or refreshing playlist data.

---

## Project Structure

```
YouTube_Playlist_Calculator/
├── public/
│   └── favicon.svg          # App favicon (YouTube-style logo)
├── src/
│   ├── components/          # UI components
│   │   ├── Header.tsx
│   │   ├── LandingHero.tsx
│   │   ├── LandingPanel.tsx
│   │   ├── PlaylistInput.tsx
│   │   ├── PlaylistResults.tsx
│   │   ├── CompareResults.tsx
│   │   ├── MergeResults.tsx
│   │   ├── PlaylistAnalytics.tsx
│   │   ├── WatchPlanner.tsx
│   │   ├── SpeedCalculator.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── VirtualVideoList.tsx
│   │   └── ...
│   ├── contexts/            # Theme, language, toast
│   ├── hooks/               # Progress, tags, keyboard shortcuts
│   ├── i18n/                # English & Hindi translations
│   ├── services/
│   │   ├── youtube.ts       # YouTube API + fetch logic
│   │   ├── playlistCache.ts # IndexedDB cache layer
│   │   ├── storage.ts       # localStorage helpers
│   │   └── pdfExport.ts     # PDF generation
│   ├── types/               # TypeScript interfaces
│   ├── utils/               # Analytics & stats helpers
│   ├── App.tsx              # Main app + routing state
│   ├── main.tsx
│   └── index.css            # Global styles + Tailwind
├── .env.example
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server (hot reload) |
| `npm run build` | Type-check + production build to `dist/` |
| `npm run preview` | Serve production build locally |
| `npm run lint` | Run ESLint |

---

## Deployment

### Vercel (recommended)

1. Push code to GitHub
2. Import repo on [vercel.com](https://vercel.com)
3. Add environment variable:
   - `VITE_YOUTUBE_API_KEY` = your YouTube API key
4. Deploy

Vite projects are auto-detected. Build command: `npm run build`, output: `dist`.

### Other platforms

Any static host works (Netlify, GitHub Pages, Cloudflare Pages). Build with `npm run build` and serve the `dist/` folder. Set `VITE_YOUTUBE_API_KEY` at build time.

> **Security note:** The API key is embedded in the client bundle at build time. For a public app, restrict the key by HTTP referrer in Google Cloud Console. For stronger protection, add a serverless API proxy (future improvement).

---

## API Quota Notes

YouTube Data API v3 has a **daily quota** (default 10,000 units/day on free tier).

Approximate cost per playlist analyze:
- Playlist metadata: ~1 unit
- Playlist items (50 videos/page): ~1 unit per page
- Video details (50 videos/batch): ~1 unit per batch

A 100-video playlist ≈ 5–7 units. IndexedDB cache avoids repeat calls for the same playlist within 24 hours.

If quota is exceeded, the app shows a clear error. Quota resets at **midnight Pacific Time**.

---

## Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit changes: `git commit -m "Add my feature"`
4. Push: `git push origin feature/my-feature`
5. Open a Pull Request

Please keep PRs focused and match existing code style (TypeScript, Tailwind, minimal comments).

---

## License

This project is licensed under the [MIT License](LICENSE).

---

## Author

**Shubham Malik**

- GitHub: [@subhm2004](https://github.com/subhm2004)
- Project: [YouTube_Playlist_Calculator](https://github.com/subhm2004/YouTube_Playlist_Calculator)

---

<p align="center">
  Made with ❤️ for anyone who ever asked <em>"how long is this playlist?"</em>
</p>
