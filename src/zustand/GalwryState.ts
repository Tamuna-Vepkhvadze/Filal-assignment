// GalwryState.ts (Zustand) - შეცვალე setSearchQuery, რათა query შეცვლისას page reset-დეს და mainGallery გაასუფთავდეს
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Photo } from "../MyApp/component/interface/interface";

interface UseGlobalStateType {
  searchQuery: string;
  gallery: Photo[];
  mainGallery: Photo[];
  galleryScrollY: number; 
  searchScrollY: number; 
  cachedPhotos: Record<string, Photo>;
  rehydrated: boolean;
  page: number;

  setSearchQuery: (query: string) => void;
  setGallery: (items: Photo[]) => void;
  appendGallery: (items: Photo[]) => void;
  setMainGallery: (items: Photo[]) => void;
  appendMainGallery: (items: Photo[]) => void;
  saveGalleryScroll: (y: number) => void; 
  saveSearchScroll: (y: number) => void; 
  clear: () => void;
  cachePhoto: (photo: Photo) => void;
  getCachedPhoto: (id: string) => Photo | undefined;
  setRehydrated: (v: boolean) => void;
  setPage: (page: number) => void;
}

export const useGlobalState = create<UseGlobalStateType>()(
  persist(
    (set, get) => ({
      searchQuery: "",
      gallery: [],
      mainGallery: [],
      galleryScrollY: 0,
      searchScrollY: 0,
      cachedPhotos: {},
      rehydrated: false,
      page: 1,
      setSearchQuery: (query) =>
        set({ 
          searchQuery: query, 
          gallery: [], 
          mainGallery: [],
          page: 1
        }),
      setGallery: (items) => set({ gallery: items }),
      appendGallery: (items) => {
        const existing = get().gallery;
        const existingIds = new Set(existing.map((i) => i.id));
        const unique = items.filter((i) => !existingIds.has(i.id));
        set({ gallery: [...existing, ...unique] });
      },
      setPage: (page) => set({ page }),
      setMainGallery: (items) => set({ mainGallery: items }),
      appendMainGallery: (items) => {
        const existing = get().mainGallery;
        const existingIds = new Set(existing.map((i) => i.id));
        const unique = items.filter((i) => !existingIds.has(i.id));
        set({ mainGallery: [...existing, ...unique] });
      },
      saveGalleryScroll: (y) => set({ galleryScrollY: y }),
      saveSearchScroll: (y) => set({ searchScrollY: y }),
      cachePhoto: (photo) =>
        set((state) => ({
          cachedPhotos: {
            ...state.cachedPhotos,
            [photo.id]: photo,
          },
        })),
      getCachedPhoto: (id) => get().cachedPhotos[id],
      clear: () => set({ 
        searchQuery: "", 
        gallery: [], 
        searchScrollY: 0, 
        cachedPhotos: {},
        page: 1, 
        mainGallery: []
      }),
      setRehydrated: (v) => set({ rehydrated: v }),
    }),
    {
      name: "search-storage",
      partialize: (state) => ({
        searchQuery: state.searchQuery,
        gallery: state.gallery,
        mainGallery: state.mainGallery,
        cachedPhotos: state.cachedPhotos,
        galleryScrollY: state.galleryScrollY,
        searchScrollY: state.searchScrollY,
        page: state.page,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) state.setRehydrated(true);
      },
    }
  )
);