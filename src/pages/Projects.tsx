import { useState } from "react";
import { useNavigate } from "react-router-dom";

const projects = [
  {
    title: "BELLAMARY",
    description: "A luxury condominium located in the heart of the city.",
    link: "/projects/bella-mary",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    isUpcoming: true
  },
  {
    title: "SÃO JOSÉ 79",
    description: "An architectural masterpiece overlooking the city.",
    link: "/projects/sao-jose",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
  },
  {
    title: "DOURO 44",
    description: "A historic building restoration project.",
    link: "/projects/douro44",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d"
  },
  {
    title: "RIVIERA CASCAIS",
    description: "A premium residential development.",
    link: "/projects/riviera-cascais",
    image: "https://images.unsplash.com/photo-1600573472591-ee6981cf35d1"
  },
];

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-primary pt-40 relative overflow-hidden">
      <div 
        className="absolute inset-0 transition-opacity duration-700 bg-cover bg-center"
        style={{
          backgroundImage: hoveredProject !== null ? `url(${projects[hoveredProject].image})` : 'none',
          opacity: hoveredProject !== null ? 0.2 : 0
        }}
      />
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="space-y-16">
          {projects.map((project, index) => (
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
                {project.isUpcoming && (
                  <span className="text-[#D3E4FD] text-lg font-light">
                    Upcoming in 2025
                  </span>
                )}
              </div>
              <div className={`overflow-hidden transition-all duration-500 ${
                hoveredProject === index ? 'h-20 opacity-100' : 'h-0 opacity-0'
              }`}>
                <p className="text-white/80 mt-4 text-lg">{project.description}</p>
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