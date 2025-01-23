import { useParams } from "react-router-dom";
import { ImageGallery } from "@/components/ImageGallery";
import { ContactForm } from "@/components/ContactForm";

const projects = {
  "bella-mary": {
    title: "BELLA MARY",
    subtitle: "A luxury condominium located in the heart of the city",
    description: "Located in a prime area, this development stands out for its architectural excellence and attention to detail. The project combines modern design with sustainable practices.",
    details: [
      "7 Exclusive Apartments",
      "Premium Finishes",
      "Sustainable Architecture",
      "Private Parking",
      "24/7 Security"
    ],
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea",
      "https://images.unsplash.com/photo-1600573472591-ee6981cf35d1",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625",
      "https://images.unsplash.com/photo-1524230572899-a752b3835840",
      "https://images.unsplash.com/photo-1496307653780-42ee777d4833"
    ],
    location: "Downtown Financial District",
    year: "2024"
  },
  "sao-jose": {
    title: "RUA SÃO JOSÉ 79",
    subtitle: "An architectural masterpiece overlooking the city",
    description: "Perched on a privileged location, this development offers breathtaking views while maintaining the highest standards of modern living.",
    details: [
      "5 Luxury Apartments",
      "Panoramic Views",
      "Smart Home Technology",
      "Rooftop Garden",
      "Concierge Service"
    ],
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      "https://images.unsplash.com/photo-1600573472591-ee6981cf35d1",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
    ],
    location: "Boa Vista District",
    year: "2023"
  },
  "restauracao": {
    title: "EDIFICIO DA RESTAURAÇÃO",
    subtitle: "A historic building restoration project",
    description: "This restoration project preserves the historical significance while incorporating modern amenities for contemporary living.",
    details: [
      "8 Boutique Apartments",
      "Historical Façade",
      "Modern Interiors",
      "Central Location",
      "High Ceilings"
    ],
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
      "https://images.unsplash.com/photo-1600573472591-ee6981cf35d1"
    ],
    location: "Historic District",
    year: "2023"
  },
  "d-joao": {
    title: "D. JOÃO IV",
    subtitle: "A premium residential development",
    description: "Combining classical architecture with modern comfort, this development sets new standards for urban living.",
    details: [
      "6 Premium Apartments",
      "Classical Design",
      "Modern Amenities",
      "Underground Parking",
      "Private Gardens"
    ],
    images: [
      "https://images.unsplash.com/photo-1600573472591-ee6981cf35d1",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
    ],
    location: "D. João IV Avenue",
    year: "2024"
  },
  "costa-cabral": {
    title: "COSTA CABRAL 1014",
    subtitle: "Modern living in a historic setting",
    description: "A perfect blend of historical architecture and contemporary design, offering unique living spaces in a prime location.",
    details: [
      "4 Luxury Residences",
      "Period Features",
      "Contemporary Design",
      "Private Terraces",
      "Secure Access"
    ],
    images: [
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
    ],
    location: "Costa Cabral Street",
    year: "2023"
  }
};

const ProjectDetail = () => {
  const { projectId } = useParams();
  const project = projectId ? projects[projectId as keyof typeof projects] : null;

  if (!project) {
    return <div className="min-h-screen pt-32">Project not found</div>;
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="h-[70vh] relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
          style={{ backgroundImage: `url(${project.images[0]})` }}
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white space-y-4 animate-fadeIn">
            <h1 className="text-6xl md:text-8xl font-display tracking-tight">{project.title}</h1>
            <p className="text-xl md:text-2xl opacity-90 font-light">{project.subtitle}</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl -mt-20 relative z-10">
        <div className="bg-white shadow-xl p-8 md:p-12 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <div className="space-y-6 animate-fadeIn">
              <h2 className="text-2xl font-display text-primary">About the Project</h2>
              <p className="text-estate-600 leading-relaxed">
                {project.description}
              </p>
              <div className="space-y-2">
                {project.details.map((detail, index) => (
                  <div 
                    key={index}
                    className="flex items-center space-x-2 text-estate-600"
                  >
                    <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6 animate-fadeIn delay-200">
              <h2 className="text-2xl font-display text-primary">Project Details</h2>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-estate-400">Location</p>
                  <p className="text-estate-800 font-medium">{project.location}</p>
                </div>
                <div>
                  <p className="text-estate-400">Year</p>
                  <p className="text-estate-800 font-medium">{project.year}</p>
                </div>
              </div>
              
              <div className="mt-8">
                <p className="text-estate-400 mb-2">Location Map</p>
                <div className="w-full h-[300px] bg-estate-100 rounded-lg overflow-hidden relative">
                  <img 
                    src="https://maps.googleapis.com/maps/api/staticmap?center=41.1579,-8.6291&zoom=15&size=800x400&scale=2&format=png&map_id=8f208f40e51d5601&key=DEMO_KEY" 
                    alt="Location Map"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-estate-800/5"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="w-4 h-4 bg-[#517fbc] rounded-full animate-pulse"></div>
                  </div>
                </div>
                <p className="text-sm text-estate-400 mt-2 text-center">
                  {project.location}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl my-24">
        <ImageGallery images={project.images} />
      </div>

      <div className="container mx-auto px-4 max-w-6xl mb-24">
        <ContactForm />
      </div>
    </div>
  );
};

export default ProjectDetail;