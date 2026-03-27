import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ReaderSettings } from '../lib/types';

interface ReaderSettingsState {
  settings: ReaderSettings;
  updateSettings: (newSettings: Partial<ReaderSettings>) => void;
}

const defaultSettings: ReaderSettings = {
  mode: 'vertical',
  direction: 'ltr',
  fit: 'width',
  background: 'dark',
  brightness: 100,
  gap: 'none',
};

export const useReaderSettingsStore = create<ReaderSettingsState>()(
  persist(
    (set) => ({
      settings: defaultSettings,
      updateSettings: (newSettings) => set((state) => ({
        settings: { ...state.settings, ...newSettings }
      })),
    }),
    {
      name: 'manga-reader-settings',
    }
  )
);
