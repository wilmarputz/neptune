import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";

const projects = [
  {
    title: "NINE-ONE",
    description: "A luxury condominium located in the heart of the city, featuring 9 exclusive residences distributed across 2 complexes.",
    link: "/projects/nine-one",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
  },
  {
    title: "BOA VISTA BLD",
    description: "An architectural masterpiece overlooking the city, combining modern design with sustainable living.",
    link: "/projects/boa-vista",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
  },
  {
    title: "EDIFICIO DA RESTAURAÇÃO",
    description: "A historic building restoration project that preserves cultural heritage while incorporating contemporary amenities.",
    link: "/projects/restauracao",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d"
  },
  {
    title: "D. JOÃO IV",
    description: "A premium residential development offering sophisticated urban living spaces.",
    link: "/projects/d-joao",
    image: "https://images.unsplash.com/photo-1600573472591-ee6981cf35d1"
  }
];

const ProjectList = () => {
  return (
    <div className="space-y-8">
      {projects.map((project, index) => (
        <div key={index} className="border-t border-gray-200 py-8 group">
          <div className="flex justify-between items-center">
            <h3 className="text-3xl font-display text-[#2e4369] group-hover:text-[#517fbc] transition-colors">
              {project.title}
            </h3>
            <Plus className="h-6 w-6 transform group-hover:rotate-45 transition-transform duration-300" />
          </div>
          <div className="h-0 overflow-hidden group-hover:h-auto transition-all duration-300">
            <p className="text-gray-600 mt-4 mb-4">{project.description}</p>
            <Link to={project.link}>
              <Button variant="outline" className="mt-2 bg-estate-800 text-white hover:bg-estate-700">
                Ver Projeto
              </Button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectList;