import type { Photo } from "../../../component/interface/interface";
import PhotoCard from "./PhotoCard";

interface Props {
  direction: (id: string) => void;
  photos?: Photo[];
  page: number;
  setPage: (page: number) => void;
  hasMore?: boolean;    
  isLoading?: boolean;   
}

const PhotoGrid = ({ photos = [], direction, page, setPage, hasMore = false, isLoading = false }: Props) => {
  if (!Array.isArray(photos) || photos.length === 0) {
    return <p className="text-center text-gray-500 py-8">No photos found.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {photos.map((el, index) => (
        <PhotoCard
          key={`${el.id}-${index}`}
          photo={el}
          index={index}
          onClick={() => direction(el.id)}
        />
      ))}

      {hasMore && (
        <button
          onClick={() => !isLoading && setPage(page + 1)}
          disabled={isLoading}
          className={`col-span-full flex justify-center py-4 rounded-lg transition
                      ${isLoading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600 text-white"}`}
        >
          {isLoading ? "Loading..." : "Load More"}
        </button>
      )}
    </div>
  );
};

export default PhotoGrid;
