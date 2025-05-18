// Using direct URL approach for all projects for consistent deployment
// BellaMary Images
const bellamaryImage1 = new URL('../../imagens/bellamary/01.jpg', import.meta.url).href;
const bellamaryImage2 = new URL('../../imagens/bellamary/02.jpg', import.meta.url).href;
const bellamaryImage3 = new URL('../../imagens/bellamary/03.jpg', import.meta.url).href;
const bellamaryImage4 = new URL('../../imagens/bellamary/04.jpg', import.meta.url).href;
const bellamaryImages = [bellamaryImage1, bellamaryImage2, bellamaryImage3, bellamaryImage4];

// Av de Sintra Images
const avSintraImage1 = new URL('../../imagens/avdesintra/01.jpg', import.meta.url).href;
const avSintraImage2 = new URL('../../imagens/avdesintra/02.jpg', import.meta.url).href;
const avSintraImage3 = new URL('../../imagens/avdesintra/03.jpg', import.meta.url).href;
const avSintra408Images = [avSintraImage1, avSintraImage2, avSintraImage3];

// Douro44 Images
const douroImage1 = new URL('../../imagens/douro44/01.jpg', import.meta.url).href;
const douroImage2 = new URL('../../imagens/douro44/02.jpg', import.meta.url).href;
const douroImage3 = new URL('../../imagens/douro44/03.jpg', import.meta.url).href;
const douro44Images = [douroImage1, douroImage2, douroImage3];

// Use the direct URL approach for São José images
const saojoseImage1 = new URL('../../imagens/saojose/IMG_5091.jpg', import.meta.url).href;
const saojoseImage2 = new URL('../../imagens/saojose/IMG_5092.jpg', import.meta.url).href;
const saojoseImage3 = new URL('../../imagens/saojose/IMG_5093.jpg', import.meta.url).href;
const saojoseImages = [saojoseImage1, saojoseImage2, saojoseImage3];

// Import specific image for Riviera Cascais
const rivieraCascaisImage = new URL('../../imagens/rivieracascais/riviera1.jpg', import.meta.url).href;

// Console log para debug das imagens carregadas
console.log('BellaMary Images:', bellamaryImages);
console.log('São José Images:', saojoseImages);
console.log('Douro44 Images:', douro44Images);
console.log('Riviera Cascais Image:', rivieraCascaisImage);

interface Project {
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  images: string[];
  location: string;
  year: string;
  mapUrl: string;
  websiteUrl: string;
  isUpcoming?: boolean;
  showWebsite?: boolean;  // Add this new property
}

export const projectsData: Record<string, Project> = {
  "bellaMary": {
    title: "BELLAMARY",
    subtitle: "A luxury condominium located in the heart of Cascais",
    description: "This exclusive development in Cascais features three luxury residences, seamlessly blending modern architecture with premium amenities for an exceptional living experience.",
    details: [
      "3 Elegant Villas",
      "Private Pool & Garden",
      "Spacious & Bright Interiors",
      "Gourmet Kitchen with High-End Appliances",
      "Prime Location in Cascais",
      "Contemporary design | Sustainable materials | Private parking"
    ],
    images: bellamaryImages,
    location: "Av de Sintra",
    year: "2024",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3113.894076862647!2d-9.420123800000001!3d38.704177799999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1ec43178629cb9%3A0xaf04902f10af4690!2sAv.%20de%20Sintra%20310%2C%202750-642%20Cascais!5e0!3m2!1spt-PT!2spt!4v1706028044948!5m2!1spt-PT!2spt",
    websiteUrl: "https://bellamarycascais.com/",
    isUpcoming: true,
    showWebsite: true  // Only BellaMary will have this set to true
  },
  "saoJose": {
    title: "SÃO JOSÉ 79",
    subtitle: "An architectural masterpiece overlooking the city",
    description: "Com uma localização privilegiada, debruçado sobre a emblemática Avenida da Liberdade, este edifício histórico foi totalmente renovado, dando origem a um empreendimento único. No rés do chão e subsolo, uma fração comercial com grande visibilidade. Nos pisos superiores, quatro elegantes frações T1, uma por andar. Todas as unidades foram totalmente renovadas, respeitando a traça original do edifício e integrando soluções modernas de conforto e eficiência.",
    details: [
      "5 Luxury Apartments",
      "Panoramic Views",
      "Smart Home Technology",
      "Rooftop Garden",
      "Concierge Service"
    ],
    images: saojoseImages,
    location: "Boa Vista District",
    year: "2023",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3112.8012006595837!2d-9.145555899999999!3d38.718963799999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd193382328fcdad%3A0x28ac4bf0c26734f0!2sR.%20S%C3%A3o%20Jos%C3%A9%2079%2C%201150-321%20Lisboa!5e0!3m2!1spt-PT!2spt!4v1706028044948!5m2!1spt-PT!2spt",
    websiteUrl: "https://www.google.com/"
  },
  "avSintra408": {  
    title: "AV DE SINTRA 408", 
    subtitle: "A historic building restoration project",
    description: "This exclusive residence in Estoril blends contemporary architecture with luxurious amenities, offering an unparalleled living experience.",
    details: [
      "5 Spacious Suites",
      "Private Pool & Garden",
      "Gourmet Space with Retractable Roof",
      "Modern & Elegant Interiors",
      "Prime Location near the Beach & Casino", 
      "High-end finishes | Ample natural light | Garage for 4 cars"
    ],
    images: avSintra408Images,  // Updated to use direct URL approach
    location: "Av de Sintra",
    year: "2023",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3113.5475053095387!2d-9.40517099999999!3d38.70988679999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1ec5c6269ac721%3A0xb5917c1b12310c6b!2sR.%20Douro%2044%2C%202765-261%20Estoril!5e0!3m2!1spt-PT!2spt!4v1706028044948!5m2!1spt-PT!2spt",
    websiteUrl: "https://www.google.com/"
  },
  "rivieraCascais": {
    title: "RIVIERA CASCAIS",
    subtitle: "Renovação de Apartamento T4 de Alto Padrão",
    description: "Renovação de Apartamento T4 de Alto Padrão\n\nIntervenção integral em apartamento T4, com instalação de piso radiante em todos os ambientes, criação de área gourmet integrada à zona social e implementação de banho turco. Projeto focado em maximizar o conforto térmico, a funcionalidade e o bem-estar.",
    details: [
      "6 Premium Apartments",
      "Classical Design",
      "Modern Amenities",
      "Underground Parking",
      "Private Gardens"
    ],
    images: [rivieraCascaisImage],
    location: "R. Prof. Flemming",
    year: "2024",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3113.8778859493878!2d-9.419386799999999!3d38.704138199999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1ec52413cdf049%3A0x14fb4b3e9b7b2228!2sCascais%20Riviera!5e0!3m2!1spt-PT!2spt!4v1706028044948!5m2!1spt-PT!2spt",
    websiteUrl: "https://www.google.com/"
  }
};

export const featuredProjects = [
  {
    title: "BELLAMARY",
    description: "A luxury condominium located in the heart of the city",
    images: bellamaryImages,  // Updated to use direct reference
    slug: "bellaMary"
  }
];

export const projectsList = Object.entries(projectsData)
  .sort((a, b) => {
    const order = ["BELLAMARY", "AV DE SINTRA 408", "SÃO JOSÉ 79", "RIVIERA CASCAIS"];
    return order.indexOf(a[1].title) - order.indexOf(b[1].title);
  })
  .map(([key, project]) => ({
    title: project.title,
    description: project.description,
    link: `/projects/${key}`,
    image: project.images[0],
    isUpcoming: project.isUpcoming ?? false
  }));