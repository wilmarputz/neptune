import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

const FeaturedProject = () => {
  return (
    <div className="relative aspect-[16/9] overflow-hidden group cursor-pointer">
      <img
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
        alt="Featured Project"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <Button variant="outline" className="text-white border-white hover:bg-white hover:text-black">
          View Project <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default FeaturedProject;