import { useEffect } from "react";
import type { UseInfiniteQueryResult, InfiniteData } from "@tanstack/react-query";
import type { Photo } from "../interface/interface";

interface InfiniteScrollProps {
  queryHooks: UseInfiniteQueryResult<InfiniteData<Photo[]>, unknown>[]; // აქ InfiniteData-ს ვადგამთ
  offset?: number;
}

const useAutoInfiniteScroll = ({ queryHooks, offset = 150 }: InfiniteScrollProps) => {
  // Flattened photos from all hooks
  const photos = queryHooks.flatMap(h => h.data?.pages.flat() ?? []);
  const isLoading = queryHooks.some(h => h.isLoading);
  const isFetchingNextPage = queryHooks.some(h => h.isFetchingNextPage);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight;
      const contentHeight = document.documentElement.scrollHeight;

      if (scrollPosition >= contentHeight - offset) {
        queryHooks.forEach(h => {
          if (h.hasNextPage && !h.isFetchingNextPage) {
            h.fetchNextPage();
          }
        });
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [queryHooks, offset]);

  return { photos, isLoading, isFetchingNextPage };
};

export default useAutoInfiniteScroll;
