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
    if (audio && audio.duration)
      audio.currentTime = (newProgress / 100) * audio.duration;
  };

  const elapsed = Math.floor((progress / 100) * track.duration);
  const remaining = track.duration - elapsed;
  const fmt = (s) =>
    `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="flex items-center gap-3 flex-1 min-w-0">
      <span
        className="text-[11px] tabular-nums w-8 text-right"
        style={{ color: 'rgba(212,175,55,0.4)' }}
      >
        {fmt(elapsed)}
      </span>
      <div
        className="relative flex-1 h-[3px] rounded-full cursor-pointer group"
        style={{ background: 'rgba(212,175,55,0.1)' }}
        onClick={handleClick}
      >
        {/* Gold fill */}
        <div
          className="absolute inset-y-0 left-0 rounded-full transition-all"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #8B7320, #D4AF37, #F0D060)',
          }}
        />
        {/* Scrubber dot */}
        <div
          className="absolute top-1/2 w-2.5 h-2.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
          style={{
            left: `${progress}%`,
            transform: 'translate(-50%, -50%)',
            background: '#F0D060',
            boxShadow: '0 0 8px rgba(212,175,55,0.6)',
          }}
        />
      </div>
      <span
        className="text-[11px] tabular-nums w-8"
        style={{ color: 'rgba(212,175,55,0.4)' }}
      >
        -{fmt(remaining)}
      </span>
    </div>
  );
}
