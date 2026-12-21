export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'projects'
  | 'faq'
  | 'blog'
  | 'contact';

export interface NavItem {
  id: PageId;
  label: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  category: 'striping' | 'sealcoating' | 'repair';
  categoryLabel: string;
  title: string;
  summary: string;
  details: string;
  applications: string[];
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'striping' | 'ada' | 'thermoplastic' | 'sealcoating' | 'repair';
  categoryLabel: string;
  surfaceType: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface FaqItem {
  id: string;
  category: 'striping' | 'sealcoating' | 'repair' | 'estimates';
  categoryLabel: string;
  question: string;
  answer: string;
}

export interface BlogArticle {
  id: string;
  topic: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  sections: {
    heading: string;
    body: string;
  }[];
  takeaway: string;
}
