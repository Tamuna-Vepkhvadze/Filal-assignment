import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useGetGallery from "../../component/Hook/useGetGallery";
import useAutoInfiniteScroll from "../../component/Hook/useInfiniteScroll";
import ElectricLoading from "../../component/loader";
import { useGlobalState } from "../../../zustand/GalwryState";

const GalleyyPage: React.FC = () => {
  const navigate = useNavigate();
  const getGallery = useGetGallery();
  const { photos, isLoading } = useAutoInfiniteScroll({ queryHooks: [getGallery] });
  const { galleryScrollY, saveGalleryScroll } = useGlobalState();

  // Scroll snapshot mount-ზე აღდგება
  useEffect(() => {
    window.scrollTo(0, galleryScrollY);
  }, [galleryScrollY]);

  // Scroll listener scroll snapshot-ისთვის
  useEffect(() => {
    const handleScroll = () => saveGalleryScroll(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [saveGalleryScroll]);

  const navigateToDetail = (id: string) => navigate(`/detilePage/${id}`);

  if (!photos || photos.length === 0) {
    return (
      <div className="p-4">
        {isLoading ? (
          <ElectricLoading />
        ) : (
          <p className="text-center py-8 text-gray-500">No photos found.</p>
        )}
      </div>
    );
  }

  return (
    <div className="p-4">
      {isLoading && photos.length === 0 && <ElectricLoading />}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {photos.map((el, ind) => (
          <div
            key={`${el.id}-${ind}`}
            onClick={() => navigateToDetail(el.id)}
            className="cursor-pointer overflow-hidden rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
          >
            <img
              src={el.urls.small}
              alt={el.alt_description ?? ""}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default GalleyyPage;
