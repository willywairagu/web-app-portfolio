// Site configuration
export interface SiteConfig {
  language: string;
  title: string;
  description: string;
}

export const siteConfig: SiteConfig = {
  language: "en",
  title: "Wilberforce | Data Engineer",
  description: "Data Engineer specializing in building scalable data platforms that grow with your business. From pipelines to warehouses, I architect systems that handle increasing data volumes effortlessly.",
};

// Navigation configuration
export interface NavLink {
  label: string;
  href: string;
}

export interface NavigationConfig {
  logo: string;
  links: NavLink[];
  contactLabel: string;
  contactHref: string;
}

export const navigationConfig: NavigationConfig = {
  logo: "Wilberforce.",
  links: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#portfolio" },
    { label: "Testimonials", href: "#testimonials" },
  ],
  contactLabel: "Let's Talk",
  contactHref: "mailto:wahomewilberforce@gmail.com",
};

// Hero section configuration
export interface HeroConfig {
  name: string;
  roles: string[];
  backgroundImage: string;
}

export const heroConfig: HeroConfig = {
  name: "WILBERFORCE",
  roles: ["Data Engineer", "Platform Architect", "Pipeline Specialist", "Cloud Expert", "Scale Enabler"],
  backgroundImage: "/images/hero-bg.jpg",
};

// About section configuration
export interface AboutStat {
  value: string;
  label: string;
}

export interface AboutImage {
  src: string;
  alt: string;
}

export interface AboutConfig {
  label: string;
  description: string;
  experienceValue: string;
  experienceLabel: string;
  stats: AboutStat[];
  images: AboutImage[];
}

export const aboutConfig: AboutConfig = {
  label: "About Me",
  description: "I'm a Data Engineer who builds data platforms designed to scale. With 5+ years of experience, I've architected systems that started small and grew to handle millions of records daily—without breaking a sweat. I specialize in cloud-native data infrastructure, ETL/ELT pipelines, and data warehouses that expand seamlessly as your business grows. From startups to enterprise organizations across 26 countries, I help teams build data foundations that won't become bottlenecks.",
  experienceValue: "5+",
  experienceLabel: "Years of\nExperience",
  stats: [
    { value: "26+", label: "Countries\nServed" },
    { value: "32M+", label: "Records\nProcessed Daily" },
    { value: "10x", label: "Max Scale\nAchieved" },
  ],
  images: [
    { src: "/images/about-1.jpg", alt: "Data platform architecture" },
    { src: "/images/about-2.jpg", alt: "Cloud infrastructure" },
    { src: "/images/about-3.jpg", alt: "Data visualization" },
    { src: "/images/about-4.jpg", alt: "Team collaboration" },
  ],
};

// Services section configuration
export interface ServiceItem {
  iconName: string;
  title: string;
  description: string;
  image: string;
}

export interface ServicesConfig {
  label: string;
  heading: string;
  services: ServiceItem[];
}

export const servicesConfig: ServicesConfig = {
  label: "Services",
  heading: "Scalable Data Platform Solutions",
  services: [
    {
      iconName: "Database",
      title: "Data Pipeline Engineering",
      description: "Build robust ETL/ELT pipelines using Apache Airflow, DBT, and modern orchestration tools. Designed to handle growing data volumes without performance degradation.",
      image: "/images/service-1.jpg",
    },
    {
      iconName: "Cloud",
      title: "Cloud Data Infrastructure",
      description: "Architect cloud-native data platforms on AWS that scale automatically. Infrastructure as Code with Terraform, auto-scaling compute, and cost-optimized storage solutions.",
      image: "/images/service-2.jpg",
    },
    {
      iconName: "Layers",
      title: "Data Warehouse Design",
      description: "Design dimensional models and data warehouses in Snowflake, Redshift, or BigQuery. Built for query performance at scale with proper partitioning and indexing strategies.",
      image: "/images/service-3.jpg",
    },
    {
      iconName: "Gauge",
      title: "Performance Optimization",
      description: "Optimize existing data systems for speed and cost. Query tuning, pipeline refactoring, and architecture upgrades to handle 10x data growth without infrastructure overhaul.",
      image: "/images/service-4.jpg",
    },
  ],
};

// Portfolio section configuration
export interface ProjectItem {
  title: string;
  category: string;
  year: string;
  image: string;
  featured?: boolean;
}

export interface PortfolioCTA {
  label: string;
  heading: string;
  linkText: string;
  linkHref: string;
}

export interface PortfolioConfig {
  label: string;
  heading: string;
  description: string;
  projects: ProjectItem[];
  cta: PortfolioCTA;
  viewAllLabel: string;
}

export const portfolioConfig: PortfolioConfig = {
  label: "Projects",
  heading: "Platforms Built to Scale",
  description: "Data platforms I've engineered that started with thousands of records and scaled to handle millions—without breaking the bank or requiring complete rebuilds.",
  projects: [
    {
      title: "VisionFund Global Data Platform",
      category: "Multi-Country Scale",
      year: "2026",
      image: "/images/portfolio-1.jpg",
      featured: true,
    },
    {
      title: "Sanku Data Transformation",
      category: "7M to 32M Users",
      year: "2023-2026",
      image: "/images/portfolio-2.jpg",
    },
    {
      title: "Digital Tube Twin",
      category: "Real-time Data",
      year: "2022",
      image: "/images/portfolio-3.jpg",
    },
    {
      title: "Akiri-Space Health Platform",
      category: "Production Data System",
      year: "2020-Present",
      image: "/images/portfolio-4.jpg",
    },
    {
      title: "Lasting Impact Analytics",
      category: "Non-profit Scale",
      year: "2023-Present",
      image: "/images/portfolio-5.jpg",
    },
  ],
  cta: {
    label: "Worried about data growth?",
    heading: "Let's Build a Platform That Scales With You",
    linkText: "Start a Conversation",
    linkHref: "mailto:wahomewilberforce@gmail.com",
  },
  viewAllLabel: "View All Projects",
};

// Testimonials section configuration
export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  image: string;
  rating: number;
}

export interface TestimonialsConfig {
  label: string;
  heading: string;
  testimonials: TestimonialItem[];
}

export const testimonialsConfig: TestimonialsConfig = {
  label: "Testimonials",
  heading: "What Teams Say",
  testimonials: [
    {
      quote: "Wilberforce built our data platform to handle 7 million users, and it scaled seamlessly to 32 million without any major architectural changes. That's the kind of future-proof engineering every team needs.",
      author: "Sanku Leadership",
      role: "Executive Team",
      company: "Project Healthy Children",
      image: "/images/testimonial-1.jpg",
      rating: 5,
    },
    {
      quote: "The platform Wilberforce engineered for VisionFund consolidated data from 26 microfinance institutions. It handles massive daily volumes while keeping costs predictable as we grow.",
      author: "VisionFund International",
      role: "Data Leadership",
      company: "World Vision",
      image: "/images/testimonial-2.jpg",
      rating: 5,
    },
    {
      quote: "He doesn't just build what you need today—he architects systems that anticipate your growth. Our data infrastructure has handled 10x volume increases without a hiccup.",
      author: "Sigma Academy",
      role: "Program Director",
      company: "Global",
      image: "/images/testimonial-3.jpg",
      rating: 5,
    },
  ],
};

// CTA section configuration
export interface CTAConfig {
  tags: string[];
  heading: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  email: string;
  backgroundImage: string;
}

export const ctaConfig: CTAConfig = {
  tags: ["Data Engineer", "Platform Architect", "Scale Specialist"],
  heading: "Ready for a Data Platform That Grows With You?",
  description: "Don't wait for performance issues to strike. Let's build a scalable data foundation that handles your current needs and future growth—without the headaches.",
  buttonText: "Let's Talk",
  buttonHref: "mailto:wahomewilberforce@gmail.com",
  email: "wahomewilberforce@gmail.com",
  backgroundImage: "/images/cta-bg.jpg",
};

// Footer section configuration
export interface FooterLinkColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface SocialLink {
  iconName: string;
  href: string;
  label: string;
}

export interface FooterConfig {
  logo: string;
  description: string;
  columns: FooterLinkColumn[];
  socialLinks: SocialLink[];
  newsletterHeading: string;
  newsletterDescription: string;
  newsletterButtonText: string;
  newsletterPlaceholder: string;
  copyright: string;
  credit: string;
}

export const footerConfig: FooterConfig = {
  logo: "Wilberforce.",
  description: "Data Engineer building scalable data platforms that grow with your business. Based in Nairobi, Kenya. Working with teams globally.",
  columns: [
    {
      title: "Services",
      links: [
        { label: "Data Pipelines", href: "#services" },
        { label: "Cloud Infrastructure", href: "#services" },
        { label: "Data Warehousing", href: "#services" },
        { label: "Performance Optimization", href: "#services" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "#about" },
        { label: "Projects", href: "#portfolio" },
        { label: "Testimonials", href: "#testimonials" },
        { label: "Contact", href: "mailto:wahomewilberforce@gmail.com" },
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "LinkedIn", href: "https://linkedin.com" },
        { label: "GitHub", href: "https://github.com" },
        { label: "Portfolio", href: "#" },
        { label: "Resume", href: "#" },
      ],
    },
  ],
  socialLinks: [
    { iconName: "Linkedin", href: "https://linkedin.com", label: "LinkedIn" },
    { iconName: "Github", href: "https://github.com", label: "GitHub" },
    { iconName: "Mail", href: "mailto:wahomewilberforce@gmail.com", label: "Email" },
  ],
  newsletterHeading: "Stay Updated",
  newsletterDescription: "Subscribe for insights on building scalable data systems.",
  newsletterButtonText: "Subscribe",
  newsletterPlaceholder: "Enter your email",
  copyright: "© 2026 Wilberforce. All rights reserved.",
  credit: "Built with React & Tailwind CSS",
};
