
import { NavItem, StatItem, VerticalItem, InvestorPoint, TeamMember, VisionPillar } from './types';
import { getAssetUrl } from './utils/assets';

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Leadership', href: '#team' },
  { label: 'Ecosystem', href: '#verticals' },
  { label: 'Impact', href: '#impact' },
  { label: 'Vision', href: '#vision' },
  { label: 'Investors', href: '#investors' },
  { label: 'Contact', href: '#contact' },
];

export const STATS: StatItem[] = [
  { label: "Trees Donated", value: "10,000+" },
  { label: "Active Users", value: "50,000+" },
  { label: "Countries Reached", value: "12+" },
  { label: "Completed Challenges", value: "1M+" }
];

export const VERTICALS: VerticalItem[] = [
  {
    name: "Challenge Platform",
    description: "A gamified self-development ecosystem with global rankings, streak systems, and impact rewards.",
    iconName: "Target"
  },
  {
    name: "BSQ Social Impact",
    description: "Projects aimed at clean water access, carbon offset programs, and global sustainability initiatives.",
    iconName: "Globe"
  },
  {
    name: "Creative Studio",
    description: "Design, video production, branding and media studio creating high-value visual assets for brands.",
    iconName: "Video"
  },
  {
    name: "Education & Academy",
    description: "Skill-focused learning platform empowering individuals in technology, business and new economy models.",
    iconName: "BookOpen"
  }
];

export const INVESTOR_POINTS: InvestorPoint[] = [
  { text: "Transparent and scalable business model" },
  { text: "Multiple high-growth verticals" },
  { text: "Strong community-driven engagement" },
  { text: "Sustainability-focused impact metrics" },
  { text: "Diverse revenue streams: digital products, memberships, partnerships" }
];

export const TEAM: TeamMember[] = [
  {
    name: "Alex V. Thorne",
    role: "Founder & CEO",
    image: getAssetUrl('team-alex.jpg', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400'),
    bio: "Visionary leader with 15+ years in fintech and sustainable innovation. Former strategy lead at Global Tech Corp.",
    linkedin: "#"
  },
  {
    name: "Sarah Chen",
    role: "Chief Technology Officer",
    image: getAssetUrl('team-sarah.jpg', 'https://images.unsplash.com/photo-1573496359-0933d276c271?auto=format&fit=crop&q=80&w=400'),
    bio: "Expert in decentralized systems and AI scalability. Driving BSQ's technical infrastructure for the future.",
    linkedin: "#"
  },
  {
    name: "Marcus Aurelius",
    role: "Head of Strategy",
    image: getAssetUrl('team-marcus.jpg', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400'),
    bio: "Focused on global expansion and strategic partnerships across Europe and MENA regions.",
    linkedin: "#"
  },
  {
    name: "Elara Vance",
    role: "VP of Social Impact",
    image: getAssetUrl('team-elara.jpg', 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400'),
    bio: "Spearheading our sustainability initiatives and community engagement programs worldwide.",
    linkedin: "#"
  }
];

export const VISION_PILLARS: VisionPillar[] = [
  {
    title: "Decentralized Governance",
    description: "Empowering communities through transparent, blockchain-based decision-making protocols ensuring fair value distribution.",
    year: "2025",
    iconName: "Cpu"
  },
  {
    title: "AI Personal Growth Engines",
    description: "Hyper-personalized learning systems utilizing adaptive AI to unlock individual human potential in real-time.",
    year: "2026",
    iconName: "Zap"
  },
  {
    title: "Planetary Regeneration",
    description: "Scaling our donation API to plant 100 million trees and secure clean water access for 10M+ people globally.",
    year: "2028",
    iconName: "Globe"
  },
  {
    title: "The BSQ Smart City",
    description: "A physical-digital hybrid smart city prototype focused on sustainability, innovation, and zero-carbon living.",
    year: "2030",
    iconName: "Layout"
  }
];
