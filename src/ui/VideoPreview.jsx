import { ExternalLink, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import useAlbumArt from '../hooks/useAlbumArt';
import usePlayerStore from '../store/usePlayerStore';

export default function VideoPreview() {
  const tracks = usePlayerStore((state) => state.tracks);
  const currentIndex = usePlayerStore((state) => state.currentIndex);
  const activeCardId = usePlayerStore((state) => state.activeCardId);
  const closeCard = usePlayerStore((state) => state.closeCard);
  const track = tracks[currentIndex];
  const { artUrl } = useAlbumArt(track.title, track.artist);

  const videoUrl = track.videoId
    ? `https://www.youtube.com/embed/${track.videoId}?autoplay=1&mute=1&playsinline=1&controls=1&rel=0`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(`${track.title} ${track.artist} official video`)}`;

  return (
    <AnimatePresence>
      {activeCardId && (
        <motion.section
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: 'spring', stiffness: 180, damping: 22 }}
          className="pointer-events-auto fixed left-1/2 top-1/2 z-40 w-[min(32rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2"
          aria-label={`${track.title} video preview`}
        >
          <div className="relative mx-auto aspect-square w-full max-w-[30rem]">
            <motion.div
              aria-hidden="true"
              animate={{ scale: [1, 1.05, 1], opacity: [0.35, 0.7, 0.35] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -inset-4 rounded-full border border-white/35 shadow-[0_0_45px_rgba(255,255,255,0.2)]"
            />
            <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-white/30 bg-black shadow-[0_0_70px_rgba(255,255,255,0.16)]">
            {track.videoId ? (
              <iframe
                title={`${track.title} official video`}
                src={videoUrl}
                className="h-full w-full scale-[1.28]"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <motion.img
                src={artUrl || undefined}
                alt={`${track.title} cover artwork`}
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="h-full w-full object-cover"
                style={{ backgroundColor: track.color }}
              />
            )}
            {!track.videoId && (
              <a
                href={videoUrl}
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/30 bg-black/70 px-4 py-2 text-xs text-white/85 backdrop-blur-md hover:bg-black/90"
              >
                Find video <ExternalLink size={14} />
              </a>
            )}
            </div>
            <button
              type="button"
              onClick={closeCard}
              className="absolute -right-1 -top-1 z-10 rounded-full border border-white/20 bg-black/65 p-2 text-white/70 shadow-lg backdrop-blur-md transition-colors hover:bg-black/90 hover:text-white"
              aria-label="Close video preview"
            >
              <X size={17} />
            </button>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}