import usePlayerStore from '../store/usePlayerStore';

export default function ProgressBar() {
  const progress = usePlayerStore((s) => s.progress);
  const setProgress = usePlayerStore((s) => s.setProgress);
  const currentIndex = usePlayerStore((s) => s.currentIndex);
  const tracks = usePlayerStore((s) => s.tracks);
  const track = tracks[currentIndex];
  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const newProgress = (x / rect.width) * 100;
    setProgress(newProgress);
    const audio = document.querySelector('audio');
    if (audio.duration) audio.currentTime = (newProgress / 100) * audio.duration;
  };

  const elapsed = Math.floor((progress / 100) * track.duration);
  const remaining = track.duration - elapsed;
  const fmt = (s) =>
    `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="flex items-center gap-3 flex-1 min-w-0">
      <span className="text-xs text-white/40 tabular-nums w-8 text-right">
        {fmt(elapsed)}
      </span>
      <div
        className="relative flex-1 h-1 bg-white/10 rounded-full cursor-pointer group"
        onClick={handleClick}
      >
        <div
          className="absolute inset-y-0 left-0 bg-white/60 group-hover:bg-white/80 rounded-full transition-colors"
          style={{ width: `${progress}%` }}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
          style={{ left: `${progress}%`, transform: 'translate(-50%, -50%)' }}
        />
      </div>
      <span className="text-xs text-white/40 tabular-nums w-8">
        -{fmt(remaining)}
      </span>
    </div>
  );
}

