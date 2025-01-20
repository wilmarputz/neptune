import { useEffect, useState } from "react";

const projects = [
  {
    title: "Nine-One",
    description: "A luxury condominium located in the heart of the city",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
  },
  {
    title: "Boa Vista BLD",
    description: "An architectural masterpiece overlooking the city",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
  }
];

const FeaturedProject = () => {
  const [currentProject, setCurrentProject] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentProject((prev) => (prev + 1) % projects.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative aspect-[16/9] overflow-hidden">
      <img
        src={projects[currentProject].image}
        alt={projects[currentProject].title}
        className="w-full h-full object-cover transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute bottom-0 left-0 p-8 text-white">
        <h3 className="text-4xl font-display mb-2">{projects[currentProject].title}</h3>
        <p className="text-lg opacity-80">{projects[currentProject].description}</p>
      </div>
    </div>
  );
};

export default FeaturedProject;