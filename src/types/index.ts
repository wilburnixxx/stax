export type PageType = 'home' | 'services' | 'packages' | 'cases' | 'about';

export interface Service {
  id: string;
  title: string;
  price: string;
  description: string;
  category: 'content' | 'design' | 'advertising' | 'ai-it';
  details: {
    includes: string[];
    process: { step: string; description: string }[];
    results: string[];
  };
}

export interface Package {
  id: string;
  title: string;
  price: string;
  description: string;
  features: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  description: string;
  image: string;
  category: string;
  technologies: string[];
  metrics: { label: string; value: string }[];
  team: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  category: 'creative' | 'marketing' | 'tech' | 'management';
  avatar: string;
  description: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  description: string;
  budget: string;
}
