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
      className={`group flex w-full items-center gap-3 border-b border-white/[0.06] px-4 py-3 text-left transition-colors ${
        isActive ? 'bg-white/[0.1]' : 'hover:bg-white/[0.06]'
      }`}
    >
      <span className="w-5 text-center text-[11px] tabular-nums text-white/35 group-hover:text-white/70">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div
        className="h-11 w-11 shrink-0 overflow-hidden rounded-md"
        style={{ backgroundColor: track.color }}
      >
        {artUrl && <img src={artUrl} alt="" className="h-full w-full object-cover" />}
      </div>
      <span className="min-w-0 flex-1">
        <strong className={`block truncate text-sm ${isActive ? 'text-white' : 'text-white/80'}`}>
          {track.title}
        </strong>
        <span className="block truncate text-xs text-white/40">{track.artist}</span>
      </span>
      <span className="text-[11px] tabular-nums text-white/30">{duration}</span>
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
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return tracks;
    return tracks.filter((track) =>
      `${track.title} ${track.artist} ${track.album} ${track.genre}`
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [query, tracks]);

  useEffect(() => {
    if (!showTrackList) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') toggleTrackList();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showTrackList, toggleTrackList]);

  if (!showTrackList) return null;

  return (
    <aside className="pointer-events-auto fixed right-4 top-4 z-50 flex max-h-[calc(100vh-8rem)] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#11131b]/90 shadow-2xl shadow-black/50 backdrop-blur-2xl">
      <header className="flex items-center justify-between border-b border-white/[0.08] px-4 py-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">Now trending</p>
          <h2 className="mt-1 text-lg font-semibold text-white">20 tracks</h2>
        </div>
        <button
          type="button"
          onClick={toggleTrackList}
          className="flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3 py-2 text-xs text-white/80 shadow-xl backdrop-blur-xl transition-colors hover:bg-white/15 hover:text-white"
          aria-label="Close track list"
        >
          <X size={18} />
          <span>Cancel</span>
        </button>
      </header>

      <label className="m-3 flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.05] px-3 py-2">
        <Search size={16} className="shrink-0 text-white/35" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search tracks or artists"
          className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/30"
          aria-label="Search tracks or artists"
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
          <p className="px-4 py-8 text-center text-sm text-white/40">No tracks found</p>
        )}
      </div>
    </aside>
  );
}
