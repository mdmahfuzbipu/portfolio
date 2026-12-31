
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
