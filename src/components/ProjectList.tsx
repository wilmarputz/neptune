import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";

const projects = [
  {
    title: "NINE-ONE",
    description: "A luxury condominium located in the heart of the city.",
    link: "/projects/nine-one",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
  },
  {
    title: "BOA VISTA BLD",
    description: "An architectural masterpiece overlooking the city.",
    link: "/projects/boa-vista",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
  },
  {
    title: "EDIFICIO DA RESTAURAÇÃO",
    description: "A historic building restoration project.",
    link: "/projects/restauracao",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d"
  }
];

const ProjectList = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-32">
      {projects.map((project, index) => (
        <div key={index} className="group">
          <div className="relative aspect-video overflow-hidden mb-8">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <h3 className="text-4xl font-display text-estate-800 mb-4">{project.title}</h3>
          <p className="text-lg text-estate-600 mb-8">{project.description}</p>
          <Button 
            onClick={() => navigate(project.link)}
            className="bg-primary text-white hover:bg-primary/90"
          >
            Ver Projeto
          </Button>
        </div>
      ))}
    </div>
  );
};

export default ProjectList;