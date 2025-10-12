import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Photo } from "../MyApp/component/interface/interface"

interface UseGlobalStateType {
  searchQuery: string
  gallery: Photo[]
  mainGallery: Photo[]
  scrollY: number
  cachedPhotos: Record<string, Photo>
  rehydrated: boolean
  setSearchQuery: (query: string) => void
  setGallery: (items: Photo[]) => void
  appendGallery: (items: Photo[]) => void
  setMainGallery: (items: Photo[]) => void
  appendMainGallery: (items: Photo[]) => void
  saveScroll: (y: number) => void
  clear: () => void
  cachePhoto: (photo: Photo) => void
  getCachedPhoto: (id: string) => Photo | undefined
  setRehydrated: (v: boolean) => void
}

export const useGlobalState = create<UseGlobalStateType>()(
  persist(
    (set, get) => ({
      searchQuery: "",
      gallery: [],
      mainGallery: [],
      scrollY: 0,
      cachedPhotos: {},
      rehydrated: false,
      setSearchQuery: (query) =>
        set({
          searchQuery: query,
          gallery: [],
        }),
      setGallery: (items) => set({ gallery: items }),
      appendGallery: (items) => {
        const existing = get().gallery
        const existingIds = new Set(existing.map((i) => i.id))
        const unique = items.filter((i) => !existingIds.has(i.id))
        set({ gallery: [...existing, ...unique] })
      },
      setMainGallery: (items) => set({ mainGallery: items }),
      appendMainGallery: (items) => {
        const existing = get().mainGallery
        const existingIds = new Set(existing.map((i) => i.id))
        const unique = items.filter((i) => !existingIds.has(i.id))
        set({ mainGallery: [...existing, ...unique] })
      },
      saveScroll: (y) => set({ scrollY: y }),
      cachePhoto: (photo) =>
        set((state) => ({
          cachedPhotos: { ...state.cachedPhotos, [photo.id]: photo },
        })),
      getCachedPhoto: (id) => get().cachedPhotos[id],
      clear: () =>
        set({
          searchQuery: "",
          gallery: [],
          mainGallery: [],
          scrollY: 0,
          cachedPhotos: {},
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
      }),
      onRehydrateStorage: () => (state) => {
        if (state) state.setRehydrated(true)
      },
    }
  )
)
