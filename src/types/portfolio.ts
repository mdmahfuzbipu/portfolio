
export type Education = {
  id: string;
  institution: string;
  degree: string;
  period: string;
  result: string;
  recognition?: string;
  coursework?: string[];
  website?: string;
};

export type Experience = {
  id: string;
  organization: string;
  role: string;
  period: string;
  type: string;
  description: string;
  highlights: string[];
  technologies: string[];
  project?: {
    name: string;
    url: string;
  };
};


export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
  github: string;
  demo?: string;
  image?: string;
  achievement?: string;
  role?: string;
  featured?: boolean;
};

export type Research = {
  slug: string;
  title: string;
  category: string;
  status: string;
  summary: string;
  background: string;
  methodology: string[];
  findings: string[];
  keywords: string[];
  venue?: string;
  year: number;
  image?: string;
  repository?: string;
  doi?: string;
};
