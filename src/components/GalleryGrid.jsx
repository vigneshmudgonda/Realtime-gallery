import { useImagesQuery } from "../hooks/useImagesQuery";
import ImageCard from "./ImageCard";
import Loader from "./Loader";
import ErrorState from "./ErrorState";

export default function GalleryGrid() {
  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useImagesQuery();

  if (isLoading) return <Loader />;
  if (isError) return <ErrorState message="Failed to load images" />;

  return (
    <>
      <div className="grid grid-cols-3 gap-4">
        {data.pages.map((page) =>
          page.map((img) => (
            <ImageCard key={img.id} image={img} />
          ))
        )}
      </div>

      <div className="flex justify-center mt-6">
        <button
          onClick={() => fetchNextPage()}
          disabled={!hasNextPage}
          className="px-4 py-2 bg-black text-white rounded"
        >
          {isFetchingNextPage ? "Loading..." : "Load More"}
        </button>
      </div>
    </>
  );
}
