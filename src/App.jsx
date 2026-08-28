import { useEffect, useRef } from 'react';
import Scene from './canvas/Scene';
import PlayerOverlay from './ui/PlayerOverlay';
import useAlbumArt from './hooks/useAlbumArt';
import usePlayerStore from './store/usePlayerStore';

export default function App() {
  const audioRef = useRef(null);
  const currentIndex = usePlayerStore((s) => s.currentIndex);
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const tracks = usePlayerStore((s) => s.tracks);
  const next = usePlayerStore((s) => s.next);
  const setProgress = usePlayerStore((s) => s.setProgress);
  const volume = usePlayerStore((s) => s.volume);
  const currentTrack = tracks[currentIndex];
  const { previewUrl } = useAlbumArt(currentTrack.title, currentTrack.artist);

  // Load new preview when track changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !previewUrl) return undefined;

    audio.src = previewUrl;
    audio.load();
    const playAudio = () => {
      if (isPlaying) audio.play().catch(() => undefined);
    };
    audio.addEventListener('canplay', playAudio, { once: true });
    return () => audio.removeEventListener('canplay', playAudio);
  }, [currentIndex, previewUrl]);

  // Play/pause sync
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying && previewUrl) {
      audio.play().catch(() => undefined);
    } else {
      audio.pause();
    }
  }, [isPlaying, previewUrl]);

  // Volume sync
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  // Allow play from user gesture
  useEffect(() => {
    const playFromGesture = () => {
      audioRef.current?.play().catch(() => undefined);
    };
    window.addEventListener('player:play', playFromGesture);
    return () => window.removeEventListener('player:play', playFromGesture);
  }, []);

  // Progress & track-end sync
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;
    const syncProgress = () => {
      if (audio.duration)
        setProgress((audio.currentTime / audio.duration) * 100);
    };
    audio.addEventListener('timeupdate', syncProgress);
    audio.addEventListener('ended', next);
    return () => {
      audio.removeEventListener('timeupdate', syncProgress);
      audio.removeEventListener('ended', next);
    };
  }, [next, setProgress]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKey = (e) => {
      if (e.target.tagName === 'INPUT') return;
      const store = usePlayerStore.getState();
      switch (e.code) {
        case 'Space':
          e.preventDefault();
          store.togglePlay();
          if (!store.isPlaying) window.dispatchEvent(new Event('player:play'));
          break;
        case 'ArrowRight':
          e.preventDefault();
          store.next();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          store.prev();
          break;
        case 'ArrowUp':
          e.preventDefault();
          store.setVolume(Math.min(1, store.volume + 0.1));
          break;
        case 'ArrowDown':
          e.preventDefault();
          store.setVolume(Math.max(0, store.volume - 0.1));
          break;
        case 'KeyS':
          store.toggleShuffle();
          break;
        case 'KeyR':
          store.cycleRepeat();
          break;
        default:
          break;
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden">
      <Scene />
      <PlayerOverlay />
      <audio ref={audioRef} preload="auto" />
    </div>
  );
}
