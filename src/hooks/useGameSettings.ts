import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Game Settings Store
 * Manages user preferences for music, sound effects, and difficulty
 * Persists settings to localStorage
 */
interface GameSettings {
  musicEnabled: boolean;
  effectsEnabled: boolean;
  difficulty: number; // 1-3 (1=easy, 1.5, 2=normal, 2.5, 3=hard) - smoother transitions
  toggleMusic: () => void;
  toggleEffects: () => void;
  setDifficulty: (difficulty: number) => void;
}

export const useGameSettings = create<GameSettings>()(
  persist(
    (set) => ({
      musicEnabled: true,
      effectsEnabled: true,
      difficulty: 2,
      toggleMusic: () => set((state) => ({ musicEnabled: !state.musicEnabled })),
      toggleEffects: () => set((state) => ({ effectsEnabled: !state.effectsEnabled })),
      setDifficulty: (difficulty) => set({ difficulty }),
    }),
    {
      name: 'game-settings',
    }
  )
);
