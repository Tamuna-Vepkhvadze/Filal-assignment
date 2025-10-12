import React, { useEffect } from "react"
import SearchHeader from "./SearchHeader"
import SearchInput from "./SearchInput"
import LoadingSpinner from "./LoadingSpinner"
import EmptyState from "./EmptyState"
import PhotoGrid from "./PhotoGrid"
import useserch from "../../../component/Hook/useserch"
import useAutoInfiniteScroll from "../../../component/Hook/useInfiniteScroll"
import { useNavigate } from "react-router-dom"
import { useGlobalState } from "../../../../zustand/GalwryState"

interface serchPageProp {
  query: string
  pageprop: string
  setQuery: (query: string) => void
}

const SerchPage: React.FC<serchPageProp> = ({ query, setQuery, pageprop }) => {
  const navigate = useNavigate()
  const direction = (id: string) => navigate(`/detilePage/${id}`)

  const { mainGallery, setMainGallery } = useGlobalState()
  const hasCache = mainGallery.length > 0

  // მხოლოდ მაშინ გააქტიურდება სერჩ ქოლი, თუ ქეში ცარიელია
  const serch = useserch(pageprop)
  const { photos, isLoading } = useAutoInfiniteScroll({
    queryHooks: hasCache ? [] : [serch],
  })

  // თუ პირველად ჩაიტვირთა და ქეში არ გვქონდა → შენახე
  useEffect(() => {
    if (!hasCache && photos.length > 0) {
      setMainGallery(photos)
    }
  }, [photos, hasCache, setMainGallery])

  const displayPhotos = hasCache ? mainGallery : photos

  console.log("📸 გაჩვენებს", displayPhotos.length, "ფოტოს")

  return (
    <div className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <SearchHeader />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SearchInput query={query} setQuery={setQuery} />

        {isLoading && !hasCache && photos.length === 0 && <LoadingSpinner />}
        {!isLoading && displayPhotos.length === 0 && query && <EmptyState />}

        {displayPhotos.length > 0 && (
          <PhotoGrid photos={displayPhotos} direction={direction} />
        )}
      </div>
    </div>
  )
}

export default SerchPage
