import { useParams } from "react-router-dom";
import { ImageGallery } from "@/components/ImageGallery";
import { ContactForm } from "@/components/ContactForm";
import { MapPin } from "lucide-react";
import { useState } from "react";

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
    year: "2024",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1977213839497!2d-46.6463325!3d-23.5646162!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0x63b9f435c2c93a7!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1635180828793!5m2!1spt-BR!2sbr",
  },
  "sao-jose": {
    title: "SÃO JOSÉ 79",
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
    year: "2023",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.8854814937384!2d-46.6529139!3d-23.5375282!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5836c7fd796b%3A0x1c5ccd29caa4b5b5!2sHigien%C3%B3polis%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1635180828793!5m2!1spt-BR!2sbr",
  },
  "douro44": {
    title: "DOURO 44",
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
    year: "2023",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.3461964322392!2d-46.6384563!3d-23.5594159!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0x63b9f435c2c93a7!2sBela%20Vista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1635180828793!5m2!1spt-BR!2sbr",
  },
  "riviera": {
    title: "RIVIERA CASCAIS",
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
    year: "2024",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.8582641124916!2d-46.6784563!3d-23.5794159!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0x63b9f435c2c93a7!2sPinheiros%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1635180828793!5m2!1spt-BR!2sbr",
  }
};

const ProjectDetail = () => {
  const { projectId } = useParams();
  const project = projectId ? projects[projectId as keyof typeof projects] : null;
  const [mapLoaded, setMapLoaded] = useState(false);

  const handleMapLoad = () => {
    setMapLoaded(true);
  };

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
                <div className="w-full h-[200px] rounded-lg overflow-hidden relative">
                  {!mapLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-estate-100">
                      <MapPin className="w-12 h-12 text-estate-400" />
                    </div>
                  )}
                  <iframe 
                    src={project.mapUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    onLoad={handleMapLoad}
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl my-24">
        <ImageGallery images={project.images} />
      </div>
    </div>
  );
};

export default ProjectDetail;

