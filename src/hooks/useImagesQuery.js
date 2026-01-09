import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";

const fetchImages = async ({ pageParam = 1 }) => {
  const res = await axios.get(
    "https://api.unsplash.com/photos",
    {
      params: {
        page: pageParam,
        per_page: 12,
      },
      headers: {
        Authorization: `Client-ID ${import.meta.env.VITE_UNSPLASH_ACCESS_KEY}`,
      },
    }
  );
  return res.data;
};

export const useImagesQuery = () => {
  return useInfiniteQuery({
    queryKey: ["images"],
    queryFn: fetchImages,
    getNextPageParam: (_, pages) => pages.length + 1,
  });
};
