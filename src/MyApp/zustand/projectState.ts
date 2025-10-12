

import { create } from 'zustand';
import type { Photo } from '../component/interface/interface';


interface PhotoState {
  photoCache: Record<string, Photo>;
  scrollPositions: Record<string, number>; 
  cachePhoto: (id: string, photo: Photo) => void;
  getCachedPhoto: (id: string) => Photo | undefined;
  setScrollPosition: (pageKey: string, position: number) => void;
  getScrollPosition: (pageKey: string) => number;
}

export const usePhotoStore = create<PhotoState>((set, get) => ({
  photoCache: {},
  scrollPositions: {},
  cachePhoto: (id, photo) => set((state) => ({
    photoCache: { ...state.photoCache, [id]: photo },
  })),
  getCachedPhoto: (id) => get().photoCache[id],
  setScrollPosition: (pageKey, position) => set((state) => ({
    scrollPositions: { ...state.scrollPositions, [pageKey]: position },
  })),
  getScrollPosition: (pageKey) => get().scrollPositions[pageKey] || 0,
}));