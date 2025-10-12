import { myaxios } from "../../axios/axios";
import type { Photo } from "../../../component/interface/interface";

export const serch = async (
  query: string,
  limit: number,
  pageParam: number
): Promise<Photo[]> => {
  if (!query.trim()) return []; // prevent empty search

  try {
    const result = await myaxios.get("/search/photos", {
      params: {
        query,
        per_page: limit,
        page: pageParam,
      },
    });

    return result.data.results; // results არის Photo[]
  } catch (error) {
    console.error(error);
    return [];
  }
};
