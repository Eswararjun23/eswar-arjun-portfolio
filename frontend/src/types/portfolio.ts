export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
}

export interface ProfileInfo {
  name: string;
  handle: string;
  role: string;
  tagline: string;
  bio: string;
  location: string;
  avatar_url: string;
  logo_url: string;
  available_for_work: boolean;
  social: SocialLinks;
}

export interface SkillItem {
  name: string;
  category: string;
  level: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  title: string;
  description: string;
  highlights: string[];
  tags: string[];
  category: string;
  github_url: string | null;
  live_url: string | null;
  featured: boolean;
  stars: number;
  forks: number;
  language: string | null;
  updated_at: string | null;
}

export interface PortfolioData {
  profile: ProfileInfo;
  skills: SkillItem[];
  projects: ProjectItem[];
  github_synced: boolean;
}

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  received_at: string;
}
