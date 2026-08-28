import { useMemo } from 'react';
import TrackCard from './TrackCard';
import usePlayerStore from '../store/usePlayerStore';

const VISIBLE_COUNT = 7;
const ARC_RADIUS = 7;
const ARC_SPREAD = Math.PI * 0.7;

export default function CardCarousel() {
  const tracks = usePlayerStore((s) => s.tracks);
  const currentIndex = usePlayerStore((s) => s.currentIndex);
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const activeCardId = usePlayerStore((s) => s.activeCardId);
  const selectTrack = usePlayerStore((s) => s.selectTrack);

  const visibleTracks = useMemo(() => {
    const middle = Math.floor(VISIBLE_COUNT / 2);
    return Array.from({ length: VISIBLE_COUNT }, (_, slot) => {
      const index = (currentIndex + slot - middle + tracks.length) % tracks.length;
      return { track: tracks[index], index };
    });
  }, [currentIndex, tracks]);

  const cardTransforms = useMemo(() => {
    return visibleTracks.map((_, i) => {
      const angle = -ARC_SPREAD / 2 + (i / (VISIBLE_COUNT - 1)) * ARC_SPREAD;
      const x = Math.sin(angle) * ARC_RADIUS;
      const z = Math.cos(angle) * ARC_RADIUS;
      const rotY = angle;
      return {
        position: [x, 0, z],
        rotation: [0, rotY, 0],
      };
    });
  }, [visibleTracks]);

  return (
    <group>
      {visibleTracks.map(({ track, index }, slot) => (
        <TrackCard
          key={track.id}
          track={track}
          index={index}
          position={cardTransforms[slot].position}
          rotation={cardTransforms[slot].rotation}
          isSelected={activeCardId === track.id}
          hasActiveCard={activeCardId !== null}
          isCurrentlyPlaying={isPlaying && currentIndex === index}
          onClick={selectTrack}
        />
      ))}
    </group>
  );
}

