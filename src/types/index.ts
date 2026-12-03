// Tipos compartilhados entre componentes

export interface SocialLink {
  title: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
}

export interface HeroProps {
  title?: string;
  date?: string;
  location?: string;
}

export interface HeaderProps {
  logoUrl?: string;
  logoAlt?: string;
}

export interface FooterProps {
  description?: string;
}

export interface InfoCardProps {
  emoji?: string;
  /** Icon images (decorative). Drawn as images so they look the same on every device; emoji is the fallback. */
  icons?: string[];
  children: React.ReactNode;
}

export interface SocialCardProps {
  title: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
}

export interface SurvivalGuideProps {
  guideUrl?: string;
}

export interface BlogPost {
  title: string;
  slug: string;
  date: string;
  author: string;
  authorImage: string;
  image?: string;
  excerpt: string;
  categories: string[];
}

export interface BlogCardProps extends BlogPost { }


