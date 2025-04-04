import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { featuredProjects } from "@/data/projects";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const FeaturedProject = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const project = featuredProjects[0];
  const images = project.images.slice(0, 6); // Limit to first 6 images

  useEffect(() => {
    const timer = setInterval(() => {
      handleNextImage();
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handlePreviousImage = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentImageIndex((prev) => 
        prev === 0 ? images.length - 1 : prev - 1
      );
      setIsTransitioning(false);
    }, 500);
  };

  const handleNextImage = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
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
          onClick={handlePreviousImage}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <button 
          onClick={handleNextImage}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          aria-label="Next image"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Project Image and Content */}
        <div 
          className="relative aspect-[16/9] overflow-hidden rounded-xl cursor-pointer group"
          onClick={() => navigate(`/projects/${project.slug}`)}
        >
          <img
            src={images[currentImageIndex]}
            alt={project.title}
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
                {project.title}
              </h3>
            </div>
          </div>
        </div>

        {/* Image Navigation Dots */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setIsTransitioning(true);
                setTimeout(() => {
                  setCurrentImageIndex(index);
                  setIsTransitioning(false);
                }, 500);
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                currentImageIndex === index 
                  ? 'bg-white w-6' 
                  : 'bg-white/50 hover:bg-white/70'
              }`}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedProject;