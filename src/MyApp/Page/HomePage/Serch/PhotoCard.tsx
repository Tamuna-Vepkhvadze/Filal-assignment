import type { Photo } from "../../../component/interface/interface"

interface Props {
  photo: Photo
  index: number
  onClick?: () => void // ✅ დამატებული პროპი
}

const PhotoCard: React.FC<Props> = ({ photo, index, onClick }) => (
  <div
    onClick={onClick} // ✅ clickable card
    key={photo.id}
    className="group relative overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-2xl 
             transition-all duration-500 transform hover:-translate-y-2 cursor-pointer" // ✅ cursor-pointer
    style={{
      animation: `fadeInUp 0.6s ease-out ${index * 0.05}s both`
    }}
  >
    <div className="aspect-square overflow-hidden">
      <img
        src={photo.urls.small}
        alt={photo.alt_description ?? "Photo"}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
    </div>

    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <p className="text-white text-sm font-medium line-clamp-2">
          {photo.alt_description ?? "Beautiful image"}
        </p>
        {photo.user && (
          <p className="text-white/80 text-xs mt-1">
            by {photo.user.name}
          </p>
        )}
      </div>
    </div>
  </div>
)

export default PhotoCard
