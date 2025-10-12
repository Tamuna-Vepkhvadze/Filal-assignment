

import useNonserch from "../../component/Hook/Nonserch";
import useGetGallery from "../../component/Hook/useGetGallery";
import useAutoInfiniteScroll from "../../component/Hook/useInfiniteScroll";
import GalleyyPage from "./GalleyyPage";
import SerchPage from "./Serch/SerchPage";
import { useGlobalState } from "../../../zustand/GalwryState";
import { useEffect } from "react";



const HomePage = () => {
  const getGallery = useGetGallery();
  const {searchQuery, setSearchQuery, clear} =useGlobalState()

  const { photos, isLoading } = useAutoInfiniteScroll({ queryHooks: [getGallery] });
   const pageprop = useNonserch(searchQuery, 300)



useEffect(() => {
  if(pageprop.trim()=== "")
    {clear()}
}, [pageprop])

  if (isLoading) return <h1>Loading ...</h1>;

  return (<>
    <SerchPage pageprop={pageprop} query={searchQuery} setQuery={setSearchQuery}/>
    {pageprop.trim() === "" && <GalleyyPage data={photos} />}
    

    
  </>)
  

};

export default HomePage;
