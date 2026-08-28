import { AnimatePresence, motion } from 'framer-motion';
import useAlbumArt from '../hooks/useAlbumArt';
import usePlayerStore from '../store/usePlayerStore';

export default function TrackInfo() {
  const currentIndex = usePlayerStore((s) => s.currentIndex);
  const tracks = usePlayerStore((s) => s.tracks);
  const track = tracks[currentIndex];
  const { artUrl, songUrl } = useAlbumArt(track.title, track.artist);
  const videoUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${track.title} ${track.artist} official video`)}`;

  return (
    <div className="flex min-w-0 items-center gap-3 mr-2">
      <div
        className="h-10 w-10 shrink-0 overflow-hidden rounded-lg shadow-lg ring-1 ring-white/10"
        style={{ backgroundColor: track.color }}
      >
        {artUrl && <img src={artUrl} alt="" className="h-full w-full object-cover" />}
      </div>
      <div className="min-w-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={track.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            <p className="text-sm font-semibold text-white truncate">
              {track.title}
            </p>
            <p className="text-xs text-white/40 truncate">
              {track.artist} &middot; {track.album}
            </p>
            <div className="mt-0.5 flex items-center gap-2">
              {songUrl && (
                <a href={songUrl} target="_blank" rel="noreferrer" className="text-[10px] text-white/30 hover:text-white transition-colors">
                  iTunes
                </a>
              )}
              <a href={videoUrl} target="_blank" rel="noreferrer" className="text-[10px] text-white/30 hover:text-white transition-colors">
                Video ↗
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
