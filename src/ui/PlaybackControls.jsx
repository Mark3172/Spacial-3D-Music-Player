import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import usePlayerStore from '../store/usePlayerStore';

export default function PlaybackControls() {
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const togglePlay = usePlayerStore((s) => s.togglePlay);
  const next = usePlayerStore((s) => s.next);
  const prev = usePlayerStore((s) => s.prev);

  const handleTogglePlay = () => {
    togglePlay();
    if (!isPlaying) window.dispatchEvent(new Event('player:play'));
  };

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={prev}
        className="p-2 text-white/60 hover:text-white transition-colors cursor-pointer"
        aria-label="Previous track"
      >
        <SkipBack size={18} fill="currentColor" />
      </button>

      <button
        onClick={handleTogglePlay}
        className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all cursor-pointer hover:scale-105 active:scale-95"
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? (
          <Pause size={20} fill="white" stroke="white" />
        ) : (
          <Play size={20} fill="white" stroke="white" />
        )}
      </button>

      <button
        onClick={next}
        className="p-2 text-white/60 hover:text-white transition-colors cursor-pointer"
        aria-label="Next track"
      >
        <SkipForward size={18} fill="currentColor" />
      </button>
    </div>
  );
}

