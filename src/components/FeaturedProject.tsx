import { useEffect, useState } from "react";
import { featuredProjects } from "@/data/projects";

const FeaturedProject = () => {
  const [currentProject, setCurrentProject] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentProject((prev) => (prev + 1) % featuredProjects.length);
        setIsTransitioning(false);
      }, 500);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative aspect-[16/9] overflow-hidden rounded-md">
      <img
        src={featuredProjects[currentProject].image}
        alt={featuredProjects[currentProject].title}
        className={`w-full h-full object-cover transition-all duration-1000 ${
          isTransitioning ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
        }`}
      />
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute bottom-0 left-0 p-8 text-white">
        <h3 className="text-4xl font-display mb-2">{featuredProjects[currentProject].title}</h3>
        <p className="text-lg opacity-80">{featuredProjects[currentProject].description}</p>
      </div>
    </div>
  );
};

export default FeaturedProject;