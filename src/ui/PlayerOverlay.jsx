import TrackInfo from './TrackInfo';
import { AnimatePresence, motion } from 'framer-motion';
import { ListMusic, X } from 'lucide-react';
import PlaybackControls from './PlaybackControls';
import ProgressBar from './ProgressBar';
import TrackList from './TrackList';
import VideoPreview from './VideoPreview';
import usePlayerStore from '../store/usePlayerStore';

export default function PlayerOverlay() {
  const tracks = usePlayerStore((s) => s.tracks);
  const toggleTrackList = usePlayerStore((s) => s.toggleTrackList);
  const showTrackList = usePlayerStore((s) => s.showTrackList);
  const activeCardId = usePlayerStore((s) => s.activeCardId);
  const closeCard = usePlayerStore((s) => s.closeCard);

  return (
    <>
      <VideoPreview />
      <AnimatePresence>
        {activeCardId && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            onClick={closeCard}
            className="pointer-events-auto fixed left-4 top-4 z-50 flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3 py-2 text-xs text-white/80 shadow-xl backdrop-blur-xl transition-colors hover:bg-white/15 hover:text-white"
            aria-label="Close video and zoom out"
          >
            <X size={15} />
            Zoom out
          </motion.button>
        )}
      </AnimatePresence>
      <div className="fixed right-4 top-4 z-40 pointer-events-none">
        <button
          type="button"
          onClick={toggleTrackList}
          className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/[0.1] bg-black/30 px-3 py-2 text-xs font-medium text-white/70 shadow-lg backdrop-blur-xl transition-colors hover:bg-white/10 hover:text-white"
          aria-label={showTrackList ? 'Close track list' : 'Open track list'}
        >
          <ListMusic size={16} />
          <span>{tracks.length}</span>
        </button>
      </div>
      <TrackList />
      <div className="fixed bottom-0 inset-x-0 z-50 flex justify-center p-4 pointer-events-none">
        <div className="pointer-events-auto w-full max-w-2xl bg-white/[0.06] backdrop-blur-2xl border border-white/[0.08] rounded-2xl px-5 py-3 shadow-2xl shadow-black/40">
        <div className="flex items-center gap-4">
          <TrackInfo />
          <PlaybackControls />
          <ProgressBar />
        </div>
        </div>
      </div>
    </>
  );
}

