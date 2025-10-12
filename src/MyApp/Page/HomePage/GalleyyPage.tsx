import React from "react";
import type { Photo } from "../../component/interface/interface";
import { useNavigate } from "react-router-dom";

interface GalleyyPageProps {
  data: Photo[];
}

const GalleyyPage: React.FC<GalleyyPageProps> = ({ data }) => {
  if (!data || data.length === 0) return <p>No photos available</p>;
const navigate = useNavigate()

const navigateFc =(id:string) => {
navigate(`/detilePage/${id}`)

}

  return (
    <div className="p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {data.map((el, ind) => (
          <div 
           onClick={() => navigateFc(el.id)}
            key={`${el.id}${ind}`}
            className=" cursor-pointer overflow-hidden rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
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
