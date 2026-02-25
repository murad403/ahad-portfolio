export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  size?: 'normal' | 'wide';
}

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  stack: string[];
  liveUrl: string;
  caseStudyUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

export interface BlogPost {
  id: string;
  title: string;
  author: string;
  date: string;
  thumbnail: string;
  excerpt: string;
}
