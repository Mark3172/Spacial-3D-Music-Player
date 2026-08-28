import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import useAlbumArt from '../hooks/useAlbumArt';
import usePlayerStore from '../store/usePlayerStore';

export default function TrackInfo() {
  const currentIndex = usePlayerStore((s) => s.currentIndex);
  const tracks = usePlayerStore((s) => s.tracks);
  const track = tracks[currentIndex];
  const { artUrl, songUrl } = useAlbumArt(track.title, track.artist);
  const videoUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${track.title} ${track.artist} official video`)}`;

  return (
    <div className="flex min-w-0 flex-1 items-center gap-3 mr-4">
      <div className="h-11 w-11 shrink-0 overflow-hidden rounded-md" style={{ backgroundColor: track.color }}>
        {artUrl ? <img src={artUrl} alt="" className="h-full w-full object-cover" /> : null}
      </div>
      <div className="min-w-0">
      <AnimatePresence mode="wait">
        <motion.div
          key={track.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
        >
          <p className="text-sm font-semibold text-white truncate">
            {track.title}
          </p>
          <p className="text-xs text-white/50 truncate">
            {track.artist} &middot; {track.album}
          </p>
          <div className="mt-1 flex items-center gap-2">
            {songUrl && <a href={songUrl} target="_blank" rel="noreferrer" className="text-[10px] text-white/40 hover:text-white" aria-label="Open song on iTunes">iTunes</a>}
            <a href={videoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-[10px] text-white/40 hover:text-white" aria-label="Find official video on YouTube">
              Video <ExternalLink size={10} />
            </a>
          </div>
        </motion.div>
      </AnimatePresence>
      </div>
    </div>
  );
}

