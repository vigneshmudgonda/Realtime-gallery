import { useImageModalStore } from "../store/useImageModalStore";

export default function ImageCard({ image }) {
  const openModal = useImageModalStore((s) => s.openModal);

  return (
    <div
      onClick={() => openModal(image)}
      className="
        cursor-pointer
        rounded-xl
        overflow-hidden
        bg-gray-100
        shadow-sm
        hover:shadow-xl
        transition
        duration-300
        group
      "
    >
      {/* Image */}
      <div className="relative w-full aspect-[4/3]">
        <img
          src={image.urls.small}
          alt={image.alt_description || "Unsplash image"}
          loading="lazy"
          className="
            absolute inset-0
            w-full h-full
            object-cover
            group-hover:scale-105
            transition-transform
            duration-300
          "
        />
      </div>

      {/* Optional footer (nice UX signal) */}
      <div className="px-3 py-2 bg-white text-xs text-gray-600 truncate">
        {image.user?.name || "Unsplash"}
      </div>
    </div>
  );
}
