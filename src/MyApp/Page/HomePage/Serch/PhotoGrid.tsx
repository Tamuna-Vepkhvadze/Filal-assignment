import type { Photo } from "../../../component/interface/interface"
import PhotoCard from "./PhotoCard"

interface Props {
  direction:(id:string) => void
  photos: Photo[]
}

const PhotoGrid = ({ photos,direction }: Props) => (
  <>
    <div className="mb-6 flex items-center justify-between">
      <p className="text-sm text-gray-600">
        Found <span className="font-semibold text-gray-900">{photos.length}</span> images
      </p>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {photos.map((el, index) => (

       <PhotoCard
  key={`${el.id}${index}`}
  photo={el}
  index={index}
  onClick={() => direction(el.id)}
/>

        
      ))}
    </div>
  </>
)
export default PhotoGrid
