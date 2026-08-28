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
  const currentTrack = tracks[currentIndex];
  const { previewUrl } = useAlbumArt(currentTrack.title, currentTrack.artist);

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
  }, [currentIndex, isPlaying, previewUrl]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying && previewUrl) {
      audio.play().catch(() => undefined);
    } else {
      audio.pause();
    }
  }, [isPlaying, previewUrl]);

  useEffect(() => {
    const playFromUserGesture = () => {
      audioRef.current?.play().catch(() => undefined);
    };
    window.addEventListener('player:play', playFromUserGesture);
    return () => window.removeEventListener('player:play', playFromUserGesture);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;
    const syncProgress = () => {
      if (audio.duration) setProgress((audio.currentTime / audio.duration) * 100);
    };
    audio.addEventListener('timeupdate', syncProgress);
    audio.addEventListener('ended', next);
    return () => {
      audio.removeEventListener('timeupdate', syncProgress);
      audio.removeEventListener('ended', next);
    };
  }, [next, setProgress]);

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden">
      <Scene />
      <PlayerOverlay />
      <audio ref={audioRef} preload="auto" />
    </div>
  );
}

