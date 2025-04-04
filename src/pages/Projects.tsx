import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { projectsList } from "@/data/projects";

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-primary pt-40 relative overflow-hidden">
      <div 
        className="absolute inset-0 transition-opacity duration-700 bg-cover bg-center"
        style={{
          backgroundImage: hoveredProject !== null ? `url(${projectsList[hoveredProject].image})` : 'none',
          opacity: hoveredProject !== null ? 0.2 : 0
        }}
      />
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="space-y-16">
          {projectsList.map((project, index) => (
            <div
              key={index}
              className="relative cursor-pointer group"
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
              onClick={() => navigate(project.link)}
            >
              <div className="flex items-center gap-4">
                <h2 className="text-4xl md:text-6xl font-display text-white transition-opacity duration-300">
                  {project.title}
                </h2>
                {project.title === "BELLAMARY" && (
                  <span className="text-[#D3E4FD] text-lg font-light">
                    Lançamento
                  </span>
                )}
                {project.title === "AV DE SINTRA 408" && (
                  <span className="text-[#D3E4FD] text-lg font-light">
                    Upcoming
                  </span>
                )}
              </div>
              <div className={`overflow-hidden transition-all duration-500 ${
                hoveredProject === index ? 'opacity-100' : 'h-0 opacity-0'
              }`}>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-px bg-white/20 transform origin-left transition-transform duration-300 scale-x-0 group-hover:scale-x-100" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;