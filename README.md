# Spatial 3D Music Player

An immersive React Three Fiber music player that turns a trending playlist into an interactive 3D carousel.

## Features

- 20-track trending music catalog with artist, album, duration, genre, and accent-color metadata
- Real album artwork loaded from the iTunes Search API
- 3D card carousel with hover tilt, active-card glow, breathing pulse, and expanding rings
- Smooth camera focus and zoom-out interaction for selected cards
- Centered circular YouTube preview for tracks with an available video ID
- Animated cover-art fallback and official-video link when no video ID is configured
- Audio preview playback with play/pause, previous, next, seeking, shuffle, repeat, mute, and volume controls
- Searchable track list drawer with keyboard Escape support

## Requirements

- Node.js 18 or newer
- npm
- Internet access for album artwork, YouTube previews, and iTunes audio previews

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite. The project uses `/spatial-music-player/` as its configured base path.

## Production Build

```bash
npm run build
npm run preview
```

## Media Notes

The project uses third-party services for prototype media:

- iTunes Search API supplies artwork, metadata, and short audio previews.
- YouTube embeds provide video previews for tracks with configured `videoId` values.
- Tracks without a `videoId` show their cover artwork and link to an official-video search.

These sources provide previews only. Full-song streaming requires a licensed provider integration such as Spotify or Apple Music.

## Project Structure

```text
src/
	canvas/       React Three Fiber scene, carousel, cards, camera, and effects
	data/         Trending track catalog
	hooks/        Artwork and media lookup hooks
	store/        Zustand player state and playback actions
	ui/           Player controls, track list, and video preview overlay
```

## GitHub

Repository: https://github.com/Mark3172/Spacial-3D-Music-Player
