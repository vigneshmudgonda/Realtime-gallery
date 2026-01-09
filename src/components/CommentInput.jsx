import { useState } from "react";


export default function CommentInput() {
const [text, setText] = useState("");


const submit = () => {
if (!text.trim()) return;
console.log("New comment:", text);
setText("");
};


return (
<div className="flex gap-2">
<input
value={text}
onChange={(e) => setText(e.target.value)}
placeholder="Add a comment..."
className="flex-1 border rounded px-2 py-1 text-sm"
/>
<button
onClick={submit}
className="bg-black text-white px-3 rounded"
>
Post
</button>
</div>
);
}