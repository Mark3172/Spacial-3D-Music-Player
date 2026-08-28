import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import usePlayerStore from '../store/usePlayerStore';

const GOLD = '#D4AF37';
const GOLD_DIM = 'rgba(212,175,55,0.45)';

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
    <div className="flex items-center gap-2">
      <button
        onClick={prev}
        className="p-2 transition-all cursor-pointer hover:scale-110 active:scale-95"
        style={{ color: GOLD_DIM }}
        onMouseEnter={(e) => { e.currentTarget.style.color = GOLD; }}
        onMouseLeave={(e) => { e.currentTarget.style.color = GOLD_DIM; }}
        aria-label="Previous track"
      >
        <SkipBack size={16} fill="currentColor" />
      </button>

      <button
        onClick={handleTogglePlay}
        className="p-2.5 rounded-full transition-all cursor-pointer hover:scale-110 active:scale-95"
        style={{
          background: 'rgba(212,175,55,0.12)',
          border: '1px solid rgba(212,175,55,0.2)',
          color: GOLD,
        }}
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? (
          <Pause size={18} fill={GOLD} stroke={GOLD} />
        ) : (
          <Play size={18} fill={GOLD} stroke={GOLD} />
        )}
      </button>

      <button
        onClick={next}
        className="p-2 transition-all cursor-pointer hover:scale-110 active:scale-95"
        style={{ color: GOLD_DIM }}
        onMouseEnter={(e) => { e.currentTarget.style.color = GOLD; }}
        onMouseLeave={(e) => { e.currentTarget.style.color = GOLD_DIM; }}
        aria-label="Next track"
      >
        <SkipForward size={16} fill="currentColor" />
      </button>
    </div>
  );
}
