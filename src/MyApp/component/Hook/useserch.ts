import { useQuery } from "@tanstack/react-query";
import type { Photo } from "../interface/interface";
import { serch } from "../../Service/ReactQuery/Query/serch";


const useSearch = (query: string, page: number) => {
  return useQuery<Photo[]>({
    queryKey: ["searchPhotos", query, page],
    queryFn: () => serch(query, page),
    staleTime: Infinity, 
    gcTime: Infinity,  
  });
};

export default useSearch;

