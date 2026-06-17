import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set) => ({
      theme: 'dark',
      soundEnabled: true,
      volume: 0.5,
      hasLoaded: false,
      achievements: [],
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
      setSoundEnabled: (soundEnabled) => set({ soundEnabled }),
      setVolume: (volume) => set({ volume }),
      setHasLoaded: (hasLoaded) => set({ hasLoaded }),
      unlockAchievement: (title) => set((state) => {
        if (state.achievements.find(a => a.title === title)) return state;
        const newAchievement = { id: Date.now(), title, visible: true };

        // Hide after 4 seconds
        setTimeout(() => {
          set((s) => ({
            achievements: s.achievements.map(a => a.id === newAchievement.id ? { ...a, visible: false } : a)
          }));
        }, 4000);

        return { achievements: [...state.achievements, newAchievement] };
      }),
    }),
    {
      name: 'portfolio-storage',
    }
  )
);
