import { Service, Project, ExperienceItem, PricingPlan, Testimonial, BlogPost } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Landing Page Design',
    description: 'High-converting, pixel-perfect landing pages tailored to your brand.',
    icon: 'Layout',
  },
  {
    id: '2',
    title: 'UI/UX for Apps',
    description: 'Intuitive mobile and web application interfaces that users love.',
    icon: 'Smartphone',
  },
  {
    id: '3',
    title: 'Branding & Identity',
    description: 'Memorable brand identities that stand out in a crowded market.',
    icon: 'Palette',
  },
  {
    id: '4',
    title: 'Web Development',
    description: 'Modern, responsive, and fast websites built with the latest technologies.',
    icon: 'Code',
    size: 'wide',
  },
  {
    id: '5',
    title: 'UX Research',
    description: 'Data-driven insights to improve your product usability and conversion.',
    icon: 'Search',
    size: 'wide',
  },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Fintech Dashboard',
    category: 'UI/UX',
    image: 'https://picsum.photos/seed/fintech/800/600',
    description: 'A comprehensive financial management dashboard focusing on clarity and data visualization.',
    stack: ['React', 'Tailwind', 'D3.js'],
    liveUrl: '#',
    caseStudyUrl: '#',
  },
  {
    id: '2',
    title: 'E-commerce Redesign',
    category: 'Web',
    image: 'https://picsum.photos/seed/shop/800/600',
    description: 'Modernizing the shopping experience for a luxury fashion brand.',
    stack: ['Next.js', 'Shopify', 'Framer Motion'],
    liveUrl: '#',
    caseStudyUrl: '#',
  },
  {
    id: '3',
    title: 'Crypto Wallet App',
    category: 'UI/UX',
    image: 'https://picsum.photos/seed/crypto/800/600',
    description: 'Secure and easy-to-use mobile wallet for managing digital assets.',
    stack: ['React Native', 'TypeScript', 'Web3'],
    liveUrl: '#',
    caseStudyUrl: '#',
  },
  {
    id: '4',
    title: 'SaaS Landing Page',
    category: 'Web',
    image: 'https://picsum.photos/seed/saas/800/600',
    description: 'High-converting landing page for a project management tool.',
    stack: ['Vite', 'Tailwind', 'GSAP'],
    liveUrl: '#',
    caseStudyUrl: '#',
  },
  {
    id: '5',
    title: 'Brand Identity: Zenith',
    category: 'Branding',
    image: 'https://picsum.photos/seed/brand/800/600',
    description: 'Complete visual identity system for a tech startup.',
    stack: ['Illustrator', 'Figma', 'After Effects'],
    liveUrl: '#',
    caseStudyUrl: '#',
  },
  {
    id: '6',
    title: 'Travel Booking Platform',
    category: 'UI/UX',
    image: 'https://picsum.photos/seed/travel/800/600',
    description: 'Streamlined booking flow for a global travel agency.',
    stack: ['React', 'Node.js', 'MongoDB'],
    liveUrl: '#',
    caseStudyUrl: '#',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: '1',
    role: 'Senior UI/UX Designer',
    company: 'Creative Pulse',
    period: '2022 - Present',
    description: 'Leading the design team in creating high-impact digital products for global clients.',
    tags: ['Figma', 'Team Lead', 'Strategy'],
  },
  {
    id: '2',
    role: 'Product Designer',
    company: 'TechFlow Systems',
    period: '2020 - 2022',
    description: 'Designed core features for a B2B SaaS platform used by over 100k users.',
    tags: ['SaaS', 'Design Systems', 'User Testing'],
  },
  {
    id: '3',
    role: 'Junior Web Designer',
    company: 'Pixel Perfect Agency',
    period: '2018 - 2020',
    description: 'Created responsive websites and marketing materials for various startups.',
    tags: ['HTML/CSS', 'Web Design', 'Branding'],
  },
];

export const PRICING: PricingPlan[] = [
  {
    id: '1',
    name: 'Starter',
    price: '$99',
    description: 'Perfect for small projects and landing pages.',
    features: [
      'Single Page Design',
      'Mobile Responsive',
      'Basic SEO Setup',
      '3 Revisions',
      'Email Support',
    ],
  },
  {
    id: '2',
    name: 'Standard',
    price: '$299',
    description: 'Ideal for growing businesses and startups.',
    features: [
      'Up to 5 Pages',
      'Custom UI/UX Design',
      'Advanced SEO',
      '5 Revisions',
      'Priority Support',
      'CMS Integration',
    ],
    isPopular: true,
  },
  {
    id: '3',
    name: 'Premium',
    price: '$699',
    description: 'Full-scale solution for established brands.',
    features: [
      'Unlimited Pages',
      'Full Brand Identity',
      'E-commerce Ready',
      'Unlimited Revisions',
      '24/7 Support',
      '1 Month Maintenance',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Alex Rivera',
    role: 'CEO at InnovateX',
    content: 'The design work exceeded our expectations. Our conversion rate increased by 40% after the redesign.',
    avatar: 'https://i.pravatar.cc/150?u=alex',
    rating: 5,
  },
  {
    id: '2',
    name: 'Sarah Chen',
    role: 'Marketing Director',
    content: 'Professional, creative, and very responsive. A pleasure to work with on our branding project.',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    rating: 5,
  },
  {
    id: '3',
    name: 'Marcus Thorne',
    role: 'Founder of Bloom',
    content: 'Exceptional attention to detail. They truly understood our vision and brought it to life.',
    avatar: 'https://i.pravatar.cc/150?u=marcus',
    rating: 5,
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of Minimalist Design',
    author: 'Alex Design',
    date: 'Oct 12, 2023',
    thumbnail: 'https://picsum.photos/seed/blog1/600/400',
    excerpt: 'Exploring how minimalism continues to evolve in the digital age.',
  },
  {
    id: '2',
    title: 'Mastering Glassmorphism in UI',
    author: 'Alex Design',
    date: 'Nov 05, 2023',
    thumbnail: 'https://picsum.photos/seed/blog2/600/400',
    excerpt: 'A deep dive into creating beautiful glass-like interfaces.',
  },
  {
    id: '3',
    title: 'Why UX Research Matters',
    author: 'Alex Design',
    date: 'Dec 20, 2023',
    thumbnail: 'https://picsum.photos/seed/blog3/600/400',
    excerpt: 'How data-driven design leads to better user experiences.',
  },
];
