import { useParams } from "react-router-dom";
import { ImageGallery } from "@/components/ImageGallery";
import { ContactForm } from "@/components/ContactForm";
import { MapPin } from "lucide-react";
import { useState } from "react";

const projects = {
  "bella-mary": {
    title: "BELLAMARY",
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
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3113.894076862647!2d-9.420123800000001!3d38.704177799999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1ec43178629cb9%3A0xaf04902f10af4690!2sAv.%20de%20Sintra%20310%2C%202750-642%20Cascais!5e0!3m2!1spt-PT!2spt!4v1706028044948!5m2!1spt-PT!2spt",
    websiteUrl: "https://www.google.com/",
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
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3112.8012006595837!2d-9.145555899999999!3d38.718963799999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd193382328fcdad%3A0x28ac4bf0c26734f0!2sR.%20S%C3%A3o%20Jos%C3%A9%2079%2C%201150-321%20Lisboa!5e0!3m2!1spt-PT!2spt!4v1706028044948!5m2!1spt-PT!2spt",
    websiteUrl: "https://www.google.com/",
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
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3113.5475053095387!2d-9.40517099999999!3d38.70988679999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1ec5c6269ac721%3A0xb5917c1b12310c6b!2sR.%20Douro%2044%2C%202765-261%20Estoril!5e0!3m2!1spt-PT!2spt!4v1706028044948!5m2!1spt-PT!2spt",
    websiteUrl: "https://www.google.com/",
  },
  "riviera-cascais": {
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
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3113.8778859493878!2d-9.419386799999999!3d38.704138199999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1ec52413cdf049%3A0x14fb4b3e9b7b2228!2sCascais%20Riviera!5e0!3m2!1spt-PT!2spt!4v1706028044948!5m2!1spt-PT!2spt",
        websiteUrl: "https://www.google.com/",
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
          <div className="mt-8">
            {project.websiteUrl && (
              <a 
                href={project.websiteUrl}
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block px-8 py-2 rounded bg-[#517fbc] text-white hover:bg-[#2e4369] transition-colors duration-300"
              >
                Visitar Website
              </a>
            )}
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

