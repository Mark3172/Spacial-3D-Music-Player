import { create } from 'zustand';
import tracks from '../data/tracks';

const usePlayerStore = create((set, get) => ({
  // --- Playlist ---
  tracks,
  currentIndex: 0,

  // --- Playback ---
  isPlaying: false,
  progress: 0,
  volume: 0.8,
  previousVolume: 0.8,

  // --- Modes ---
  shuffle: false,
  repeatMode: 'off', // 'off' | 'one' | 'all'

  // --- Selection (camera focus) ---
  selectedIndex: null,
  activeCardId: null,

  // --- Track list panel ---
  showTrackList: false,

  // --- Shuffle history (to avoid repeats) ---
  shuffleHistory: [],

  // --- Actions ---
  play: () => set({ isPlaying: true }),
  pause: () => set({ isPlaying: false }),
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),

  setProgress: (progress) => set({ progress }),

  setVolume: (volume) => set({ volume, previousVolume: volume > 0 ? volume : get().previousVolume }),
  toggleMute: () => {
    const { volume, previousVolume } = get();
    if (volume > 0) {
      set({ volume: 0 });
    } else {
      set({ volume: previousVolume || 0.8 });
    }
  },

  toggleShuffle: () => set((state) => ({ shuffle: !state.shuffle, shuffleHistory: [] })),

  cycleRepeat: () =>
    set((state) => {
      const modes = ['off', 'one', 'all'];
      const nextIdx = (modes.indexOf(state.repeatMode) + 1) % modes.length;
      return { repeatMode: modes[nextIdx] };
    }),

  toggleTrackList: () => set((state) => ({ showTrackList: !state.showTrackList })),

  selectTrack: (index) => {
    const state = get();
    if (state.selectedIndex === index) {
      set({ selectedIndex: null, activeCardId: null });
    } else {
      set({
        selectedIndex: index,
        activeCardId: state.tracks[index].id,
        currentIndex: index,
        isPlaying: true,
        progress: 0,
      });
    }
  },

  closeCard: () => set({ selectedIndex: null, activeCardId: null }),

  next: () =>
    set((state) => {
      const { tracks, currentIndex, shuffle, repeatMode, shuffleHistory } = state;

      // Repeat one: restart current track
      if (repeatMode === 'one') {
        return { progress: 0, isPlaying: true };
      }

      let nextIndex;
      if (shuffle) {
        // Pick random track not in recent history
        const available = tracks
          .map((_, i) => i)
          .filter((i) => i !== currentIndex && !shuffleHistory.includes(i));
        if (available.length === 0) {
          // All played — reset history
          nextIndex = Math.floor(Math.random() * tracks.length);
          return {
            currentIndex: nextIndex,
            selectedIndex: nextIndex,
            activeCardId: tracks[nextIndex].id,
            progress: 0,
            isPlaying: true,
            shuffleHistory: [nextIndex],
          };
        }
        nextIndex = available[Math.floor(Math.random() * available.length)];
        return {
          currentIndex: nextIndex,
          selectedIndex: nextIndex,
          activeCardId: tracks[nextIndex].id,
          progress: 0,
          isPlaying: true,
          shuffleHistory: [...shuffleHistory, nextIndex].slice(-10),
        };
      }

      nextIndex = currentIndex + 1;
      if (nextIndex >= tracks.length) {
        if (repeatMode === 'all') {
          nextIndex = 0;
        } else {
          // Stop at end
          return { isPlaying: false, progress: 100 };
        }
      }

      return {
        currentIndex: nextIndex,
        selectedIndex: nextIndex,
        activeCardId: tracks[nextIndex].id,
        progress: 0,
        isPlaying: true,
      };
    }),

  prev: () =>
    set((state) => {
      const prevIndex =
        (state.currentIndex - 1 + state.tracks.length) % state.tracks.length;
      return {
        currentIndex: prevIndex,
        selectedIndex: prevIndex,
        activeCardId: state.tracks[prevIndex].id,
        progress: 0,
        isPlaying: true,
      };
    }),
}));

export default usePlayerStore;
