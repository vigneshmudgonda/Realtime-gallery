export default function Feed() {
return (
<div className="p-6">
<h2 className="text-xl font-semibold mb-4">Live Feed</h2>
<ul className="space-y-3">
{["User reacted ❤️", "User commented 💬", "Image viewed 👀"].map((item, i) => (
<li key={i} className="bg-white p-3 rounded shadow-sm">
{item}
</li>
))}
</ul>
</div>
);
}