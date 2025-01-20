import { useState } from "react";
import { useNavigate } from "react-router-dom";

const projects = [
  {
    title: "NINE-ONE",
    description: "A luxury condominium located in the heart of the city.",
    link: "/projects/nine-one"
  },
  {
    title: "BOA VISTA BLD",
    description: "An architectural masterpiece overlooking the city.",
    link: "/projects/boa-vista"
  },
  {
    title: "EDIFICIO DA RESTAURAÇÃO",
    description: "A historic building restoration project.",
    link: "/projects/restauracao"
  },
  {
    title: "D. JOÃO IV",
    description: "A premium residential development.",
    link: "/projects/d-joao"
  },
  {
    title: "COSTA CABRAL 1014",
    description: "Modern living in a historic setting.",
    link: "/projects/costa-cabral"
  }
];

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const navigate = useNavigate();

  const handleProjectClick = (link: string) => {
    navigate(link);
  };

  return (
    <div className="min-h-screen bg-white pt-32">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="space-y-16">
          {projects.map((project, index) => (
            <div
              key={index}
              className="relative cursor-pointer group"
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
              onClick={() => handleProjectClick(project.link)}
            >
              <h2 className="text-4xl md:text-6xl font-display transition-opacity duration-300">
                {project.title}
              </h2>
              <div className={`overflow-hidden transition-all duration-500 ${
                hoveredProject === index ? 'h-20 opacity-100' : 'h-0 opacity-0'
              }`}>
                <p className="text-estate-600 mt-4 text-lg">{project.description}</p>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-px bg-estate-200 transform origin-left transition-transform duration-300 scale-x-0 group-hover:scale-x-100" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;