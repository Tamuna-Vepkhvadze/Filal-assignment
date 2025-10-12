import { useInfiniteQuery } from "@tanstack/react-query";
import type { Photo } from "../interface/interface";
import { serch } from "../../Service/ReactQuery/Query/serch";


const limit = 20;

const useSearch = (query: string) => {
  return useInfiniteQuery<Photo[]>({
    queryKey: ["searchPhotos", query],
    queryFn: ({ pageParam = 1 }) => serch(query, limit, pageParam as number),
   getNextPageParam: (lastPage, allPages) =>
      lastPage.length < limit ? undefined : allPages.length + 1,
    initialPageParam: 1,
    
  });
};

export default useSearch;