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
  //metadata
  date?: string;
  projectType?: string;
  scope?: string;
  role?: string;
  result?: string;

  //homepage
  featured?: boolean;
  highlightDescription?: string;
  //links
  repositoryUrl?: string;
  demoUrl?: string;

  details?: ProjectDetails;
}

export interface ProjectHeading {
  text: string;
  id: string;
}
