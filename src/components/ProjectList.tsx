import { Plus } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "NINE-ONE",
    description: "A luxury condominium located in the heart of the city, featuring 9 exclusive residences distributed across 2 complexes.",
    link: "/projects/nine-one"
  },
  {
    title: "BOA VISTA BLD",
    description: "An architectural masterpiece overlooking the city, combining modern design with sustainable living.",
    link: "/projects/boa-vista"
  },
  {
    title: "EDIFICIO DA RESTAURAÇÃO",
    description: "A historic building restoration project that preserves cultural heritage while incorporating contemporary amenities.",
    link: "/projects/restauracao"
  },
  {
    title: "D. JOÃO IV",
    description: "A premium residential development offering sophisticated urban living spaces.",
    link: "/projects/d-joao"
  }
];

const ProjectList = () => {
  return (
    <div className="space-y-8">
      {projects.map((project, index) => (
        <Link to={project.link} key={index} className="block">
          <div className="border-t border-gray-200 py-8 group cursor-pointer">
            <div className="flex justify-between items-center">
              <h3 className="text-3xl font-display text-[#2e4369] group-hover:text-[#517fbc] transition-colors">{project.title}</h3>
              <Plus className="h-6 w-6 transform group-hover:rotate-45 transition-transform duration-300" />
            </div>
            <div className="h-0 overflow-hidden group-hover:h-20 transition-all duration-300">
              <p className="text-gray-600 mt-4">{project.description}</p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default ProjectList;