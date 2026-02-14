
export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
  kpis?: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface CaseStudy {
  title: string;
  category: string;
  context: string;
  objective: string;
  solution: string;
  results: string[];
  tools: string[];
}
