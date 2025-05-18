/**
 * NEPTUNE DEVELOPMENTS PROJECT DATA
 * ================================
 * 
 * This file contains all project data for the Neptune website including images, descriptions, and metadata.
 * 
 * IMAGE LOADING GUIDE:
 * -------------------
 * 1. We use the direct URL approach with new URL() for all images to ensure they work in both development and production.
 * 2. Image paths should reference files in the src/imagens directory with correct folder names and file names.
 * 3. When adding new projects or images, make sure the files actually exist at the specified paths.
 * 4. If you're unsure about image paths, check the src/imagens directory structure first.
 * 5. For external images (when local images aren't available), use complete URLs like the Douro44 placeholder.
 * 
 * ADDING A NEW PROJECT:
 * -------------------
 * 1. Add the image imports following the pattern of existing projects
 * 2. Add a new entry to the projectsData object with all required fields
 * 3. Update the order array in projectsList if you want to control the display order
 * 4. Add translations for the project in both locales/en/translation.json and locales/pt/translation.json
 *
 * DEPLOYMENT NOTES:
 * ---------------
 * The vercel.json file handles routing for page refreshes and direct URL access in production.
 * If images don't appear in production but work in development, double check path case sensitivity.
 */

// Use direct paths to images in the public folder
// BellaMary Images - including all available images
const bellamaryImages = [
  '/imagens/bellaMary/aprincipal.jpg', // Imagem principal
  '/imagens/bellaMary/18.jpg',         // VISTA AEREA GERAL
  '/imagens/bellaMary/1.jpg',
  '/imagens/bellaMary/2.jpg',          // SALA DE ESTAR
  '/imagens/bellaMary/3.jpg',
  '/imagens/bellaMary/4.jpg',
  '/imagens/bellaMary/5.jpg',
  '/imagens/bellaMary/6.jpg',
  '/imagens/bellaMary/7.jpg',
  '/imagens/bellaMary/8.jpg',
  '/imagens/bellaMary/9.jpg',          // SALA DE ESTAR COM VISTA
  '/imagens/bellaMary/10.jpg',
  '/imagens/bellaMary/11.jpg',
  '/imagens/bellaMary/12.jpg',
  '/imagens/bellaMary/13.jpg',
  '/imagens/bellaMary/14.jpg',
  '/imagens/bellaMary/16.jpg',
  '/imagens/bellaMary/17.jpg'
];

// Av de Sintra Image
const avSintra408Images = [
  '/imagens/avdesintra/avdesintra408.png'
];

// Placeholder image for Douro44 project since folder doesn't exist
const douroPlaceholderImage = 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1470';
const douro44Images = [douroPlaceholderImage];

// São José image (single image)
const saojoseImages = [
  '/imagens/saoJose/saojose.png'
];

// Riviera Cascais image
const rivieraCascaisImage = '/imagens/riviera/riviera1.jpg';

// Console log para debug das imagens carregadas
console.log('BellaMary Images:', bellamaryImages);
console.log('São José Images:', saojoseImages);
console.log('Douro44 Images (placeholder):', douro44Images);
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