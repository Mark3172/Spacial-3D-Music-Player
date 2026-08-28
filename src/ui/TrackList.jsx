import { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import useAlbumArt from '../hooks/useAlbumArt';
import usePlayerStore from '../store/usePlayerStore';

function TrackListItem({ track, index, isActive, onSelect }) {
  const { artUrl } = useAlbumArt(track.title, track.artist);
  const duration = `${Math.floor(track.duration / 60)}:${String(track.duration % 60).padStart(2, '0')}`;

  return (
    <button
      type="button"
      onClick={() => onSelect(index)}
      className="group flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors"
      style={{
        borderBottom: '1px solid rgba(212,175,55,0.06)',
        background: isActive ? 'rgba(212,175,55,0.08)' : 'transparent',
      }}
      onMouseEnter={(e) => {
        if (!isActive) e.currentTarget.style.background = 'rgba(212,175,55,0.04)';
      }}
      onMouseLeave={(e) => {
        if (!isActive) e.currentTarget.style.background = 'transparent';
      }}
    >
      <span className="w-5 text-center text-[11px] tabular-nums" style={{ color: 'rgba(212,175,55,0.3)' }}>
        {String(index + 1).padStart(2, '0')}
      </span>
      <div
        className="h-10 w-10 shrink-0 overflow-hidden rounded-lg"
        style={{ backgroundColor: track.color }}
      >
        {artUrl && <img src={artUrl} alt="" className="h-full w-full object-cover" />}
      </div>
      <span className="min-w-0 flex-1">
        <strong
          className="block truncate text-sm"
          style={{ color: isActive ? '#D4AF37' : '#E8DCC8' }}
        >
          {track.title}
        </strong>
        <span className="block truncate text-xs" style={{ color: 'rgba(212,175,55,0.35)' }}>
          {track.artist}
        </span>
      </span>
      <span className="text-[11px] tabular-nums" style={{ color: 'rgba(212,175,55,0.25)' }}>
        {duration}
      </span>
    </button>
  );
}

export default function TrackList() {
  const tracks = usePlayerStore((s) => s.tracks);
  const currentIndex = usePlayerStore((s) => s.currentIndex);
  const showTrackList = usePlayerStore((s) => s.showTrackList);
  const toggleTrackList = usePlayerStore((s) => s.toggleTrackList);
  const selectTrack = usePlayerStore((s) => s.selectTrack);
  const [query, setQuery] = useState('');

  const filteredTracks = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tracks;
    return tracks.filter((t) =>
      `${t.title} ${t.artist} ${t.album}`.toLowerCase().includes(q)
    );
  }, [query, tracks]);

  useEffect(() => {
    if (!showTrackList) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') toggleTrackList();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [showTrackList, toggleTrackList]);

  if (!showTrackList) return null;

  return (
    <aside
      className="pointer-events-auto fixed right-4 top-4 z-50 flex max-h-[calc(100vh-8rem)] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl"
      style={{
        background: 'rgba(12,10,6,0.92)',
        backdropFilter: 'blur(24px)',
        border: '1px solid rgba(212,175,55,0.1)',
        boxShadow: '0 8px 40px rgba(0,0,0,0.5)',
      }}
    >
      <header className="flex items-center justify-between px-4 py-4" style={{ borderBottom: '1px solid rgba(212,175,55,0.08)' }}>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em]" style={{ color: 'rgba(212,175,55,0.4)' }}>
            Now trending
          </p>
          <h2 className="mt-1 text-lg font-semibold" style={{ color: '#E8DCC8' }}>
            {tracks.length} tracks
          </h2>
        </div>
        <button
          type="button"
          onClick={toggleTrackList}
          className="flex items-center gap-2 rounded-full px-3 py-2 text-xs transition-colors cursor-pointer"
          style={{
            background: 'rgba(212,175,55,0.08)',
            border: '1px solid rgba(212,175,55,0.15)',
            color: 'rgba(212,175,55,0.6)',
          }}
          aria-label="Close track list"
        >
          <X size={16} />
          <span>Close</span>
        </button>
      </header>

      <label
        className="m-3 flex items-center gap-2 rounded-lg px-3 py-2"
        style={{
          background: 'rgba(212,175,55,0.04)',
          border: '1px solid rgba(212,175,55,0.08)',
        }}
      >
        <Search size={16} style={{ color: 'rgba(212,175,55,0.3)' }} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tracks or artists"
          className="min-w-0 flex-1 bg-transparent text-sm outline-none"
          style={{ color: '#E8DCC8' }}
          aria-label="Search"
        />
      </label>

      <div className="overflow-y-auto">
        {filteredTracks.length > 0 ? (
          filteredTracks.map((track) => (
            <TrackListItem
              key={track.id}
              track={track}
              index={tracks.indexOf(track)}
              isActive={tracks.indexOf(track) === currentIndex}
              onSelect={selectTrack}
            />
          ))
        ) : (
          <p className="px-4 py-8 text-center text-sm" style={{ color: 'rgba(212,175,55,0.3)' }}>
            No tracks found
          </p>
        )}
      </div>
    </aside>
  );
}
