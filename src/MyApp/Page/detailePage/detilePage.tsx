import { useNavigate, useParams } from "react-router-dom";
import { useGlobalState } from "../../../zustand/GalwryState";
import { useEffect, useState } from "react";
import useGetPhotoId from "../../component/Hook/useGetPhotoId";
import Modal from "../../component/modal/modal";
import DetailCard from "./DetailCard";
import LoadingSpinner from "../HomePage/Serch/LoadingSpinner";

const DetilePage = () => {
  const { cachePhoto, getCachedPhoto, rehydrated } = useGlobalState();
  const { id } = useParams();
  const navigate = useNavigate();
  const [isopen, setisopen] = useState(true);

  const cached = id && rehydrated ? getCachedPhoto(id) : undefined;



  const { data, isLoading } = useGetPhotoId(id as string, {
    enabled: !!(id && rehydrated && !cached),
  });

  useEffect(() => {
    if (data) cachePhoto(data);
  }, [data, cachePhoto]);

  const detailPhoto = cached || data;

  const isclose = () => {
    setisopen(false);
    navigate("/");
  };

  if (isLoading || !rehydrated) return <LoadingSpinner />;

  if (!detailPhoto) return (
    <div className="flex justify-center items-center h-screen text-gray-500">
      Photo not found
    </div>
  );

  return (
    <Modal isclose={isclose} isopen={isopen}>
      <DetailCard data={detailPhoto} />
    </Modal>
  );
};

export default DetilePage;