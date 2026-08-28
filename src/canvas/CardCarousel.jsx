import { useMemo } from 'react';
import TrackCard from './TrackCard';
import usePlayerStore from '../store/usePlayerStore';

const VISIBLE = 7;
const ARC_RADIUS = 7;
const ARC_SPREAD = Math.PI * 0.72;

export default function CardCarousel() {
  const tracks = usePlayerStore((s) => s.tracks);
  const currentIndex = usePlayerStore((s) => s.currentIndex);
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const selectedIndex = usePlayerStore((s) => s.selectedIndex);
  const selectTrack = usePlayerStore((s) => s.selectTrack);

  // Show a sliding window of 7 cards centered on currentIndex
  const visibleTracks = useMemo(() => {
    const mid = Math.floor(VISIBLE / 2);
    return Array.from({ length: VISIBLE }, (_, slot) => {
      const idx =
        (currentIndex + slot - mid + tracks.length) % tracks.length;
      return { track: tracks[idx], index: idx };
    });
  }, [currentIndex, tracks]);

  // Compute arc positions for the 7 visible slots
  const transforms = useMemo(
    () =>
      Array.from({ length: VISIBLE }, (_, i) => {
        const angle =
          -ARC_SPREAD / 2 + (i / (VISIBLE - 1)) * ARC_SPREAD;
        return {
          position: [
            Math.sin(angle) * ARC_RADIUS,
            0,
            Math.cos(angle) * ARC_RADIUS,
          ],
          rotation: [0, angle, 0],
        };
      }),
    []
  );

  return (
    <group>
      {visibleTracks.map(({ track, index }, slot) => (
        <TrackCard
          key={track.id}
          track={track}
          index={index}
          position={transforms[slot].position}
          rotation={transforms[slot].rotation}
          isSelected={selectedIndex === index}
          hasActiveCard={selectedIndex !== null}
          isCurrentlyPlaying={isPlaying && currentIndex === index}
          onClick={selectTrack}
        />
      ))}
    </group>
  );
}
