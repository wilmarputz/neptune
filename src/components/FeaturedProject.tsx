import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { featuredProjects } from "@/data/projects";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const FeaturedProject = () => {
  const [currentProject, setCurrentProject] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    const timer = setInterval(() => {
      handleNextProject();
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handlePreviousProject = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentProject((prev) => 
        prev === 0 ? featuredProjects.length - 1 : prev - 1
      );
      setIsTransitioning(false);
    }, 500);
  };

  const handleNextProject = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentProject((prev) => (prev + 1) % featuredProjects.length);
      setIsTransitioning(false);
    }, 500);
  };

  return (
    <div className="space-y-12">
      <h2 className="text-6xl font-display text-white mb-16 text-center animate-fadeIn">
        {t("featured.title")}
      </h2>
      
      <div className="relative group">
        {/* Navigation Arrows */}
        <button 
          onClick={handlePreviousProject}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          aria-label="Previous project"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <button 
          onClick={handleNextProject}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          aria-label="Next project"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Project Image and Content */}
        <div 
          className="relative aspect-[16/9] overflow-hidden rounded-xl cursor-pointer group"
          onClick={() => navigate(`/projects/${featuredProjects[currentProject].slug}`)}
        >
          <img
            src={featuredProjects[currentProject].image}
            alt={featuredProjects[currentProject].title}
            className={`w-full h-full object-cover transition-all duration-1000 group-hover:scale-105 ${
              isTransitioning ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
            }`}
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/60 group-hover:to-black/70 transition-all duration-300" />
          
          {/* Project Info */}
          <div className="absolute bottom-0 left-0 p-8 w-full">
            <div className="max-w-2xl mx-auto text-center">
              <h3 className="text-[#F5F5DC] text-4xl font-display mb-3 group-hover:scale-105 transition-transform duration-300 drop-shadow-lg">
                {featuredProjects[currentProject].title}
              </h3>
              <p className="text-lg text-[#F5F5DC]/90 drop-shadow-lg">
                {featuredProjects[currentProject].description}
              </p>
            </div>
          </div>
        </div>

        {/* Project Navigation Dots */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {featuredProjects.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setIsTransitioning(true);
                setTimeout(() => {
                  setCurrentProject(index);
                  setIsTransitioning(false);
                }, 500);
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                currentProject === index 
                  ? 'bg-white w-6' 
                  : 'bg-white/50 hover:bg-white/70'
              }`}
              aria-label={`Go to project ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedProject;