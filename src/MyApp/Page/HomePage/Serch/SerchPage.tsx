import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LoadingSpinner from "./LoadingSpinner";
import EmptyState from "./EmptyState";
import PhotoGrid from "./PhotoGrid";
import { useGlobalState } from "../../../../zustand/GalwryState";
import useSearch from "../../../component/Hook/useserch";

interface SerchPageProps {
  query: string;
  pageprop: string;
}

const SerchPage: React.FC<SerchPageProps> = ({ query, pageprop }) => {
  const navigate = useNavigate();
  const { mainGallery, appendMainGallery, setMainGallery, page, setPage, searchScrollY, saveSearchScroll } =
    useGlobalState();

  const { data, isLoading } = useSearch(pageprop, page);
  

  useEffect(() => {
    window.scrollTo(0, searchScrollY);
  }, [searchScrollY]);

 
  useEffect(() => {
    const handleScroll = () => saveSearchScroll(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [saveSearchScroll]);

 
  useEffect(() => {
    if (data && data.length > 0) {
      appendMainGallery(data);
    }
  }, [data, appendMainGallery]);

  
  useEffect(() => {
    if (!pageprop.trim()) {
      setMainGallery([]);
      setPage(1);
    }
  }, [pageprop, setMainGallery, setPage]);

  const goToDetail = (id: string) => navigate(`/detilePage/${id}`);

  const displayPhotos = mainGallery;

  const perPage = 20; 
  const hasMore = data ? data.length === perPage : false;

  return (
    <div className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading && displayPhotos.length === 0 && <LoadingSpinner />}
        {!isLoading && displayPhotos.length === 0 && query && <EmptyState />}

        {displayPhotos.length > 0 && (
          <PhotoGrid
            photos={displayPhotos}
            direction={goToDetail}
            page={page}
            setPage={setPage}
            isLoading={isLoading}
            hasMore={hasMore}
          />
        )}
      </div>
    </div>
  );
};

export default SerchPage;
