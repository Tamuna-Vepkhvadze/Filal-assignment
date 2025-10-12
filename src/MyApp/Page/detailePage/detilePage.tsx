import { useNavigate, useParams } from "react-router-dom"
import { useGlobalState } from "../../../zustand/GalwryState"
import { useEffect, useState } from "react"
import useGetPhotoId from "../../component/Hook/useGetPhotoId"
import Modal from "../../component/modal/modal"
import DetailCard from "./DetailCard"
import LoadingSpinner from "../HomePage/Serch/LoadingSpinner"

const DetilePage = () => {
  const { cachePhoto, getCachedPhoto } = useGlobalState()
  const { id } = useParams()
  const navigate = useNavigate()
  const [isopen, setisopen] = useState(true)

  const cached = id ? getCachedPhoto(id) : undefined

  // 👉 მხოლოდ მაშინ გაუშვი Hook, თუ ქეშში არ არის ფოტო
  const { data, isLoading } = useGetPhotoId(id as string, {
    enabled: !cached, // <--- ეს ხაზია ოქრო
  })

  // თუ პირველად წამოვიდა, ქეშში ჩააგდე
  useEffect(() => {
    if (data) cachePhoto(data)
  }, [data, cachePhoto])

  const detailPhoto = cached || data

  const isclose = () => {
    setisopen(false)
    navigate("/")
  }

  if (!detailPhoto && isLoading) return <LoadingSpinner />

  if (!detailPhoto)
    return (
      <div className="flex justify-center items-center h-screen text-gray-500">
        Photo not found
      </div>
    )

  return (
    <Modal isclose={isclose} isopen={isopen}>
      <DetailCard data={detailPhoto} />
    </Modal>
  )
}
export default DetilePage