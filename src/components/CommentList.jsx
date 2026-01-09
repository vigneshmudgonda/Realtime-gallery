export default function CommentList() {
return (
<div className="flex-1 overflow-y-auto mb-3">
<p className="text-sm text-gray-600 mb-2">Comments</p>
<ul className="space-y-2">
<li className="text-sm bg-gray-100 p-2 rounded">Nice photo! 👌</li>
<li className="text-sm bg-gray-100 p-2 rounded">Love this 🔥</li>
</ul>
</div>
);
}