export interface ProjectDetail {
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
}

export interface FeaturedProject {
  title: string;
  description: string;
  image: string;
  slug: string;
}

export interface ProjectListItem {
  title: string;
  description: string;
  link: string;
  image: string;
  isUpcoming: boolean;
}