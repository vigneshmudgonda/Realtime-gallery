import { useImageModalStore } from "../store/useImageModalStore";
import EmojiBar from "./EmojiBar";
import CommentList from "./CommentList";
import CommentInput from "./CommentInput";


export default function ImageModal() {
const { selectedImage, closeModal } = useImageModalStore();


if (!selectedImage) return null;


return (
<div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
<div className="bg-white w-[80%] max-w-4xl rounded-lg overflow-hidden flex">
{/* Image */}
<div className="w-2/3 bg-black">
<img
src={selectedImage.urls.regular}
alt=""
className="w-full h-full object-contain"
/>
</div>


{/* Interaction Panel */}
<div className="w-1/3 p-4 flex flex-col">
<EmojiBar />
<CommentList />
<CommentInput />


<button
onClick={closeModal}
className="mt-4 text-sm text-gray-500 hover:text-black"
>
Close
</button>
</div>
</div>
</div>
);
}