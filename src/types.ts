export interface PortfolioInfo {
  name: string;
  title: string;
  tagline: string;
  shortBio: string;
  academicGoal: string;
  currentRole: string;
  company: string;
  location: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  scholarUrl: string;
  orcidUrl?: string;
  avatarUrl?: string;
  targetDegree: string;
  targetSpecialization: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Industry' | 'Research';
  description: string;
  highlights: string[];
  techStack: string[];
  current?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  gpa: string;
  honors?: string;
  thesisTitle?: string;
  thesisAdvisor?: string;
  coursework: string[];
}

export interface PublicationItem {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  type: 'Conference' | 'Journal' | 'Preprint';
  doi?: string;
  pdfUrl?: string;
  abstract: string;
  citationsCount?: number;
}

export interface SkillGroup {
  categoryName: string;
  skills: {
    name: string;
    description?: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Research' | 'Systems' | 'ML Infrastructure';
  description: string;
  keyOutcomes: string[];
  techStack: string[];
  githubUrl?: string;
  paperUrl?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
