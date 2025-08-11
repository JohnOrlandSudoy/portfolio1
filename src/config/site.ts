import { SiteConfig, Service, Testimonial, PricingPlan, Project, NavItem } from '../types';

export const siteConfig: SiteConfig = {
  name: 'Portfolio Pro',
  title: 'Portfolio Pro - Premium Business Portfolio Template',
  description: 'A premium, customizable business portfolio template built with React, TypeScript, and Tailwind CSS. Perfect for entrepreneurs, freelancers, and agencies.',
  url: 'https://your-domain.com',
  ogImage: 'https://your-domain.com/og.jpg',
  links: {
    twitter: 'https://twitter.com/yourusername',
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourusername',
    email: 'hello@yourdomain.com',
  },
};

export const navigation: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Contact', href: '/contact' },
];

export const services: Service[] = [
  {
    id: '1',
    title: 'Web Development',
    description: 'Custom web applications built with modern technologies and best practices.',
    icon: 'Code',
    features: [
      'Responsive Design',
      'Performance Optimization',
      'SEO Implementation',
      'API Integration',
    ],
  },
  {
    id: '2',
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive user interfaces that enhance user experience.',
    icon: 'Palette',
    features: [
      'User Research',
      'Wireframing',
      'Prototyping',
      'Design Systems',
    ],
  },
  {
    id: '3',
    title: 'Digital Strategy',
    description: 'Comprehensive digital solutions to grow your business online.',
    icon: 'TrendingUp',
    features: [
      'Market Analysis',
      'Brand Strategy',
      'Content Planning',
      'Growth Optimization',
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'CEO',
    company: 'TechStart Inc',
    content: 'Exceptional work and attention to detail. The project was delivered on time and exceeded our expectations.',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=400',
    rating: 5,
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Product Manager',
    company: 'Innovation Labs',
    content: 'Professional, reliable, and incredibly talented. Would definitely work with them again.',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?w=400',
    rating: 5,
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    role: 'Founder',
    company: 'Creative Studio',
    content: 'Outstanding results that transformed our digital presence. Highly recommended!',
    avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?w=400',
    rating: 5,
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    id: '1',
    name: 'Starter',
    description: 'Perfect for small projects and getting started.',
    price: 999,
    currency: '$',
    period: 'project',
    features: [
      'Responsive Design',
      'Basic SEO Setup',
      '3 Revisions',
      '30 Days Support',
      'Source Code',
    ],
    cta: 'Get Started',
  },
  {
    id: '2',
    name: 'Professional',
    description: 'Ideal for growing businesses and complex projects.',
    price: 2499,
    currency: '$',
    period: 'project',
    popular: true,
    features: [
      'Everything in Starter',
      'Advanced SEO',
      'Performance Optimization',
      'Unlimited Revisions',
      '90 Days Support',
      'CMS Integration',
    ],
    cta: 'Most Popular',
  },
  {
    id: '3',
    name: 'Enterprise',
    description: 'For large-scale projects requiring custom solutions.',
    price: 4999,
    currency: '$',
    period: 'project',
    features: [
      'Everything in Professional',
      'Custom Development',
      'API Integrations',
      'Priority Support',
      '1 Year Maintenance',
      'Training Sessions',
    ],
    cta: 'Contact Us',
  },
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'E-commerce Platform',
    description: 'Modern e-commerce solution with advanced features and seamless user experience.',
    image: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?w=600',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/username/repo',
  },
  {
    id: '2',
    title: 'SaaS Dashboard',
    description: 'Comprehensive dashboard with real-time analytics and data visualization.',
    image: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?w=600',
    tags: ['Vue.js', 'Python', 'MongoDB', 'Chart.js'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/username/repo',
  },
  {
    id: '3',
    title: 'Mobile App',
    description: 'Cross-platform mobile application with native performance.',
    image: 'https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg?w=600',
    tags: ['React Native', 'Firebase', 'TypeScript'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/username/repo',
  },
  {
    id: '4',
    title: 'Brand Website',
    description: 'Premium brand website with stunning visuals and smooth animations.',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?w=600',
    tags: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/username/repo',
  },
];