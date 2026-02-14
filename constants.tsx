
import { Experience, SkillCategory, CaseStudy } from './types';

export const PERSONAL_INFO = {
  name: "Mohammed Elboukhari",
  role: "Customer Success Manager",
  company: "Afflatus Consulting Group",
  location: "Kénitra, Morocco",
  tagline: "Turning complex marketing systems into performance and impact.",
  email: "m.elboukhari@afflatus.ma",
  linkedin: "https://linkedin.com/in/elboukharimohammed",
  heroImage: "/photo.jpg" // Local high-resolution professional photo from public folder
};

export const EXPERIENCES: Experience[] = [
  {
    company: "Afflatus Consulting Group",
    role: "Customer Success Manager",
    period: "Jul 2024 – Present",
    description: [
      "Orchestrating end-to-end customer success initiatives for high-tier consulting clients.",
      "Implementing advanced automated workflows to streamline client onboarding.",
      "Optimizing CRM architectures to enhance data visibility and reporting accuracy."
    ],
    kpis: [
      "Reduced churn rate by 15% through proactive engagement models.",
      "Increased user engagement by 40% via automated education sequences."
    ]
  },
  {
    company: "Afflatus Consulting Group",
    role: "Marketing Specialist (Intern)",
    period: "Feb 2024 – Jun 2024",
    description: [
      "Developed comprehensive social media strategies aligned with brand identity.",
      "Created high-impact storytelling content for B2B branding campaigns.",
      "Managed lead generation funnels with a focus on conversion rate optimization."
    ]
  },
  {
    company: "COGELAB.MA",
    role: "Marketing Assistant (Intern)",
    period: "Previous Experiences",
    description: [
      "Assisted in on-the-ground operational marketing and organization.",
      "Contributed to problem-solving initiatives in fast-paced lab environments.",
      "Gained foundational skills in marketing logistics and coordination."
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Strategic Marketing",
    skills: ["Brand Positioning", "Market Research", "Growth Strategy", "Storytelling", "Budget Management"]
  },
  {
    title: "Digital Marketing",
    skills: ["SEO/SEM", "Content Strategy", "Social Media Management", "Email Marketing", "PPC Campaigns"]
  },
  {
    title: "Automation & CRM",
    skills: ["HubSpot/Salesforce", "Zapier", "Marketing Funnels", "Behavioral Emailing", "Data Analysis"]
  },
  {
    title: "Soft Skills",
    skills: ["Project Management", "Problem Solving", "Client Relationship", "Communication", "Leadership"]
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    title: "Enterprise Automation Overhaul",
    category: "Automation",
    context: "A mid-sized consultancy was losing leads due to manual follow-up delays.",
    objective: "Automate the entire lead-to-onboarding lifecycle.",
    solution: "Designed a multi-stage Zapier + CRM workflow with behavioral triggers.",
    results: ["100% lead follow-up rate", "Lead response time reduced from 24h to < 5 min"],
    tools: ["HubSpot", "Zapier", "Trello"]
  },
  {
    title: "Churn Reduction Strategy",
    category: "Customer Success",
    context: "Client churn was peaking at 12% monthly.",
    objective: "Identify and mitigate friction points in the client journey.",
    solution: "Implemented a 'Health Score' dashboard and automated check-ins.",
    results: ["Churn dropped to 4.5% in 6 months", "Upsell opportunities increased by 20%"],
    tools: ["Excel Data Models", "CRM Dashboards"]
  },
  {
    title: "Brand Storytelling Pivot",
    category: "Branding",
    context: "Traditional firm struggling to resonate with a modern tech audience.",
    objective: "Refresh digital presence without losing historical credibility.",
    solution: "New content pillar strategy focusing on thought leadership and LinkedIn authority.",
    results: ["300% increase in LinkedIn organic reach", "Top-of-mind awareness improvement"],
    tools: ["Canva", "LinkedIn Ads", "Google Analytics"]
  }
];
