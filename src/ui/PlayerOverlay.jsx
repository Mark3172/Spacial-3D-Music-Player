import { ListMusic, AudioLines, Shuffle, Repeat, Repeat1 } from 'lucide-react';
import TrackInfo from './TrackInfo';
import PlaybackControls from './PlaybackControls';
import ProgressBar from './ProgressBar';
import TrackList from './TrackList';
import usePlayerStore from '../store/usePlayerStore';

const GOLD = '#D4AF37';
const GOLD_DIM = 'rgba(212,175,55,0.35)';

function FloatingButton({ icon: Icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center w-11 h-11 rounded-xl transition-all cursor-pointer hover:scale-110 active:scale-95"
      style={{
        background: active
          ? 'rgba(212,175,55,0.18)'
          : 'rgba(20,18,12,0.6)',
        border: `1px solid ${active ? 'rgba(212,175,55,0.35)' : 'rgba(212,175,55,0.1)'}`,
        color: active ? GOLD : GOLD_DIM,
        boxShadow: active
          ? '0 4px 20px rgba(212,175,55,0.15)'
          : '0 4px 12px rgba(0,0,0,0.3)',
        backdropFilter: 'blur(12px)',
      }}
      aria-label={label}
    >
      <Icon size={18} />
    </button>
  );
}

export default function PlayerOverlay() {
  const toggleTrackList = usePlayerStore((s) => s.toggleTrackList);
  const showTrackList = usePlayerStore((s) => s.showTrackList);
  const showVisualizer = usePlayerStore((s) => s.showVisualizer);
  const toggleVisualizer = usePlayerStore((s) => s.toggleVisualizer);
  const shuffle = usePlayerStore((s) => s.shuffle);
  const toggleShuffle = usePlayerStore((s) => s.toggleShuffle);
  const repeatMode = usePlayerStore((s) => s.repeatMode);
  const cycleRepeat = usePlayerStore((s) => s.cycleRepeat);

  const RepeatIcon = repeatMode === 'one' ? Repeat1 : Repeat;

  return (
    <>
      {/* Floating action buttons — right side */}
      <div className="fixed right-5 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3 pointer-events-auto">
        <FloatingButton
          icon={Shuffle}
          label="Toggle shuffle"
          active={shuffle}
          onClick={toggleShuffle}
        />
        <FloatingButton
          icon={AudioLines}
          label="Toggle visualizer"
          active={showVisualizer}
          onClick={toggleVisualizer}
        />
        <FloatingButton
          icon={RepeatIcon}
          label={`Repeat: ${repeatMode}`}
          active={repeatMode !== 'off'}
          onClick={cycleRepeat}
        />
        <FloatingButton
          icon={ListMusic}
          label="Track list"
          active={showTrackList}
          onClick={toggleTrackList}
        />
      </div>

      {/* Track list panel */}
      <TrackList />

      {/* Bottom player bar */}
      <div className="fixed bottom-0 inset-x-0 z-50 flex justify-center p-4 pointer-events-none">
        <div
          className="pointer-events-auto w-full max-w-2xl rounded-2xl px-5 py-3"
          style={{
            background: 'rgba(12, 10, 6, 0.7)',
            backdropFilter: 'blur(24px)',
            border: '1px solid rgba(212,175,55,0.1)',
            boxShadow:
              '0 -4px 30px rgba(0,0,0,0.4), 0 0 60px rgba(212,175,55,0.03)',
          }}
        >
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
