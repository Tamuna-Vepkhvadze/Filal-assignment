import { useNavigate, useParams } from "react-router-dom";
import useGetPhotoId from "../../component/Hook/useGetPhotoId";
import Modal from "../../component/modal/modal";
import DetailCard from "./DetailCard";

import { useState } from "react";
import LoadingSpinner from "../Serch/LoadingSpinner";
const DetilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading } = useGetPhotoId(id as string,);
 const [isopen, setisopen] = useState(true)
  const isclose = () => {
    setisopen(false);
    navigate(-1);
  };
  if (isLoading ) return <LoadingSpinner />;
  if (!data) return (
    <div className="flex justify-center items-center h-screen text-gray-500">
      Photo not found
    </div>
  );
  return (
    <Modal isclose={isclose} isopen={isopen}>
      <DetailCard data={data} />
    </Modal>
  );
};
export default DetilePage;