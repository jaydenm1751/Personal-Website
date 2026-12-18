export interface ProjectDetails {
  problem?: string;
  architecture?: string;
  challenges?: string;
  results?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  status: "Public" | "Private";
  date?: string;
  featured?: boolean;
  highlightDescription?: string;
  repositoryUrl?: string;
  demoUrl?: string;
  details?: ProjectDetails;
}

export interface ProjectHeading {
  text: string;
  id: string;
}
