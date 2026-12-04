# AYAVE — Music for Moods

A Spotify-inspired web music player powered by the YouTube IFrame Player API, built with HTML, Tailwind CSS, and Vanilla JavaScript.

## Features

- **Curated Multi-Language Library**: Browse and filter tracks across **All**, **English**, **Hindi**, **Bengali**, and **Others** categories.
- **YouTube Playback**: Streams audio/video via the YouTube IFrame Player API with automatic YouTube thumbnail previews.
- **Search & Custom Tracks**:
  - Live search across local songs by title or artist.
  - Paste any YouTube URL or 11-character Video ID directly into the search bar to play it immediately.
  - Optional YouTube Data API key support for live YouTube search.
- **Player Controls**: Play/pause, previous/next track, 10-second rewind/forward, shuffle, repeat, seekable progress bar, and volume control.
- **Favorites**: Like/unlike tracks with state saved in `localStorage` and quick access from the sidebar and **My Favorites** view.

## Tech Stack

- **Frontend**: HTML5, Tailwind CSS, Font Awesome, Vanilla JavaScript
- **Media**: YouTube IFrame Player API
- **Build Tool**: Vite (`@tailwindcss/vite`)

## Project Structure

```text
Ayave/
├── assets/          # Logos, icons, and category background images
├── public/
│   └── script.js    # Song catalog, YouTube player integration, and UI logic
├── index.html       # Main application layout
├── styles.css       # Custom stylesheet
├── vite.config.mjs  # Vite + Tailwind configuration
└── package.json     # Project metadata and npm scripts
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. **Build for production**

   ```bash
   npm run build
   ```

4. **Preview the production build**

   ```bash
   npm run preview
   ```

## Adding or Editing Songs

Edit the `SONGS` array in `public/script.js`:

```js
{
    id: 20,
    title: "Song Title",
    artist: "Artist Name",
    category: "hindi", // "english" | "hindi" | "bengali" | "others"
    youtubeId: "YOUTUBE_VIDEO_ID",
    isFavorite: false
}
```

Thumbnails are loaded automatically from `https://img.youtube.com/vi/<youtubeId>/hqdefault.jpg`.

## License

ISC
