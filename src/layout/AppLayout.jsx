import Gallery from "../components/Gallery";
import Feed from "../components/Feed";


export default function AppLayout() {
return (
<div className="h-screen flex bg-gray-100">
{/* Gallery Section */}
<div className="w-2/3 border-r bg-white overflow-y-auto">
<Gallery />
</div>


{/* Feed Section */}
<div className="w-1/3 bg-gray-50 overflow-y-auto">
<Feed />
</div>
</div>
);
}