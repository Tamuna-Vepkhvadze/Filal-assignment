import { useQuery, type QueryKey, type UseQueryOptions } from "@tanstack/react-query"
import getPhotoId from "../../Service/ReactQuery/Query/getPhotoId"
import type { Photo } from "../interface/interface"

const useGetPhotoId = (
  id: string,
  options?: Omit<
    UseQueryOptions<Photo | undefined, Error, Photo | undefined, QueryKey>,
    "queryKey" | "queryFn"
  >
) => {
  return useQuery<Photo | undefined, Error>({
    queryKey: ["chashPhoto", id],
    queryFn: () => getPhotoId(id),
    enabled: !!id && (options?.enabled ?? true),
    refetchOnWindowFocus: false,
    ...options,
  })
}

export default useGetPhotoId
