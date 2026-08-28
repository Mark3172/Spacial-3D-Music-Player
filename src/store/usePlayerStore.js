import { create } from 'zustand';
import tracks from '../data/tracks';

const usePlayerStore = create((set, get) => ({
  tracks,
  currentIndex: 0,
  isPlaying: false,
  progress: 0,
  volume: 0.8,
  previousVolume: 0.8,
  shuffle: false,
  repeatMode: 'off',
  selectedIndex: null,
  showTrackList: false,
  shuffleHistory: [],

  play: () => set({ isPlaying: true }),
  pause: () => set({ isPlaying: false }),
  togglePlay: () => set((s) => ({ isPlaying: !s.isPlaying })),
  setProgress: (p) => set({ progress: p }),

  setVolume: (v) =>
    set({ volume: v, previousVolume: v > 0 ? v : get().previousVolume }),
  toggleMute: () => {
    const { volume, previousVolume } = get();
    set(volume > 0 ? { volume: 0 } : { volume: previousVolume || 0.8 });
  },

  toggleShuffle: () =>
    set((s) => ({ shuffle: !s.shuffle, shuffleHistory: [] })),
  cycleRepeat: () =>
    set((s) => {
      const m = ['off', 'one', 'all'];
      return { repeatMode: m[(m.indexOf(s.repeatMode) + 1) % m.length] };
    }),

  toggleTrackList: () => set((s) => ({ showTrackList: !s.showTrackList })),

  selectTrack: (index) => {
    const s = get();
    if (s.selectedIndex === index) {
      set({ selectedIndex: null });
    } else {
      set({
        selectedIndex: index,
        currentIndex: index,
        isPlaying: true,
        progress: 0,
      });
    }
  },

  closeCard: () => set({ selectedIndex: null }),

  next: () =>
    set((s) => {
      if (s.repeatMode === 'one') return { progress: 0, isPlaying: true };
      let ni;
      if (s.shuffle) {
        const avail = s.tracks
          .map((_, i) => i)
          .filter((i) => i !== s.currentIndex && !s.shuffleHistory.includes(i));
        ni =
          avail.length === 0
            ? Math.floor(Math.random() * s.tracks.length)
            : avail[Math.floor(Math.random() * avail.length)];
        return {
          currentIndex: ni,
          selectedIndex: ni,
          progress: 0,
          isPlaying: true,
          shuffleHistory: [...s.shuffleHistory, ni].slice(-10),
        };
      }
      ni = s.currentIndex + 1;
      if (ni >= s.tracks.length) {
        if (s.repeatMode === 'all') ni = 0;
        else return { isPlaying: false, progress: 100 };
      }
      return {
        currentIndex: ni,
        selectedIndex: ni,
        progress: 0,
        isPlaying: true,
      };
    }),

  prev: () =>
    set((s) => {
      const pi =
        (s.currentIndex - 1 + s.tracks.length) % s.tracks.length;
      return {
        currentIndex: pi,
        selectedIndex: pi,
        progress: 0,
        isPlaying: true,
      };
    }),
}));

export default usePlayerStore;
