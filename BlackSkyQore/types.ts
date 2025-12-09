
export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  label: string;
  value: string;
}

export interface VerticalItem {
  name: string;
  description: string;
  iconName: 'Target' | 'Globe' | 'Video' | 'BookOpen';
}

export interface InvestorPoint {
  text: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
  linkedin?: string;
}

export interface VisionPillar {
  title: string;
  description: string;
  year: string;
  iconName: 'Cpu' | 'Globe' | 'Zap' | 'Layout';
}

export type SectionId = 'hero' | 'about' | 'verticals' | 'impact' | 'vision' | 'investors' | 'contact';
