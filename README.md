# Spatial 3D Music Player

An immersive React Three Fiber music player that turns a trending playlist into an interactive 3D carousel.

## Features

- 20-track trending music catalog with artist, album, duration, genre, and accent-color metadata
- Real album artwork loaded from the iTunes Search API
- 3D card carousel with hover tilt, active-card glow, breathing pulse, and expanding rings
- Smooth camera focus and zoom-out interaction for selected cards
- Audio preview playback with play/pause, previous, next, seeking, shuffle, repeat, mute, and volume controls
- Searchable track list drawer with keyboard Escape support
- Keyboard shortcuts for playback, navigation, seeking, volume, mute, and the track list

## Requirements

- Node.js 18 or newer
- npm
- Internet access for album artwork and iTunes audio previews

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

These sources provide previews only. Full-song streaming requires a licensed provider integration such as Spotify or Apple Music.

## Project Structure

```text
src/
	canvas/       React Three Fiber scene, carousel, cards, camera, and effects
	data/         Trending track catalog
	hooks/        Artwork and audio preview lookup hooks
	store/        Zustand player state and playback actions
	ui/           Player controls, track list, progress bar, and track information
```

## Keyboard Controls

| Key | Action |
| --- | --- |
| `Space` | Play or pause |
| `ArrowLeft` / `ArrowRight` | Previous or next track |
| `Shift` + `ArrowLeft` / `ArrowRight` | Seek backward or forward |
| `ArrowUp` / `ArrowDown` | Increase or decrease volume |
| `M` | Mute or restore volume |
| `L` | Open or close the track list |
| `Escape` | Close the track list |

## GitHub

Repository: https://github.com/Mark3172/Spacial-3D-Music-Player
