import { ProjectDetail, FeaturedProject, ProjectListItem } from "@/types/project";

// Importação dinâmica de todas as imagens das pastas
const douro44Images = import.meta.glob('../imagens/douro44/*.{png,jpg,jpeg}', {
  eager: true,
  as: 'url'
});

const bellamaryImages = import.meta.glob('../imagens/bellamary/*.{png,jpg,jpeg}', {
  eager: true,
  as: 'url'
});

const saojoseImages = import.meta.glob('../imagens/saojose/*.{png,jpg,jpeg}', {
  eager: true,
  as: 'url'
});

export const projectsData: Record<string, ProjectDetail> = {
  "bella-mary": {
    title: "projects.bellaMary.title",
    subtitle: "projects.bellaMary.subtitle",
    description: "projects.bellaMary.description",
    details: [
      "projects.bellaMary.details.item1",
      "projects.bellaMary.details.item2",
      "projects.bellaMary.details.item3",
      "projects.bellaMary.details.item4",
      "projects.bellaMary.details.item5",
      "projects.bellaMary.details.item6"
    ],
    images: Object.values(bellamaryImages),
    location: "projects.bellaMary.location",
    year: "2024",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3113.894076862647!2d-9.420123800000001!3d38.704177799999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1ec43178629cb9%3A0xaf04902f10af4690!2sAv.%20de%20Sintra%20310%2C%202750-642%20Cascais!5e0!3m2!1spt-PT!2spt!4v1706028044948!5m2!1spt-PT!2spt",
    websiteUrl: "https://www.google.com/",
    isUpcoming: true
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
    images: Object.values(saojoseImages),
    location: "Boa Vista District",
    year: "2023",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3112.8012006595837!2d-9.145555899999999!3d38.718963799999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd193382328fcdad%3A0x28ac4bf0c26734f0!2sR.%20S%C3%A3o%20Jos%C3%A9%2079%2C%201150-321%20Lisboa!5e0!3m2!1spt-PT!2spt!4v1706028044948!5m2!1spt-PT!2spt",
    websiteUrl: "https://www.google.com/"
  },
  "douro44": {
    title: "DOURO 44",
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
    images: Object.values(douro44Images),
    location: "Estoril",
    year: "2023",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3113.5475053095387!2d-9.40517099999999!3d38.70988679999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1ec5c6269ac721%3A0xb5917c1b12310c6b!2sR.%20Douro%2044%2C%202765-261%20Estoril!5e0!3m2!1spt-PT!2spt!4v1706028044948!5m2!1spt-PT!2spt",
    websiteUrl: "https://www.google.com/"
  },
  "riviera-cascais": {
    title: "RIVIERA CASCAIS",
    subtitle: "A premium residential development",
    description: "A premium residential development offering sophisticated urban living spaces.",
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
    websiteUrl: "https://www.google.com/"
  }
};

export const featuredProjects: FeaturedProject[] = [
  {
    title: "projects.bellaMary.title",
    description: "projects.bellaMary.shortDescription",
    image: projectsData["bella-mary"].images[0],
    slug: "bella-mary"
  },
  {
    title: "projects.douro44.title",
    description: "projects.douro44.shortDescription",
    image: projectsData["douro44"].images[0],
    slug: "douro44"
  }
];

export const projectsList: ProjectListItem[] = Object.entries(projectsData).map(([key, project]) => ({
  title: project.title,
  description: project.description,
  link: `/projects/${key}`,
  image: project.images[0],
  isUpcoming: project.isUpcoming ?? false
}));
