import { useState } from "react";


const emojis = ["❤️", "😂", "🔥", "👏"];


export default function EmojiBar() {
const [counts, setCounts] = useState({});


const react = (emoji) => {
setCounts((prev) => ({
...prev,
[emoji]: (prev[emoji] || 0) + 1,
}));
};


return (
<div className="flex gap-3 mb-4">
{emojis.map((e) => (
<button
key={e}
onClick={() => react(e)}
className="text-xl"
>
{e} {counts[e] || 0}
</button>
))}
</div>
);
}