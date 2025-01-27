import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { useTranslation } from 'react-i18next';

const projects = [
  {
    title: "BELLA MARY",
    description: "A luxury condominium located in the heart of the city, featuring 9 exclusive residences distributed across 2 complexes.",
    link: "/projects/bella-mary",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
  },
  {
    title: "SÃO JOSÉ 79",
    description: "An architectural masterpiece overlooking the city, combining modern design with sustainable living.",
    link: "/projects/sao-jose",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
  },
  {
    title: "DOURO 44",
    description: "A historic building restoration project that preserves cultural heritage while incorporating contemporary amenities.",
    link: "/projects/douro44",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d"
  },
  {
    title: "RIVIERA CASCAIS",
    description: "A premium residential development offering sophisticated urban living spaces.",
    link: "/projects/riviera-cascais",
    image: "https://images.unsplash.com/photo-1600573472591-ee6981cf35d1"
  }
];

const ProjectList = () => {
  const { t } = useTranslation();

  return (
    <div className="space-y-8">
      {projects.map((project, index) => (
        <div key={index} className="border-gray-200 py-8 group">
          <div className="flex justify-between items-center">
            <h3 className="text-3xl font-display text-[#2e4369] group-hover:text-[#517fbc] transition-colors duration-300">
              {project.title}
            </h3>
            <Plus className="h-6 w-6 transform group-hover:rotate-45 transition-transform duration-300" />
          </div>
          <div className="h-0 overflow-hidden group-hover:h-auto transition-all duration-300">
            <p className="text-gray-600 mt-4 mb-4">{project.description}</p>
            <Link to={project.link}>
              <Button className="mt-2 bg-[#517fbc] text-white hover:bg-[#2e4369]">
                {t('projects.viewProject')}
              </Button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectList;