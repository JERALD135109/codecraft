import projectsRaw from '@/content/projects.json';

export type Project = {
  id: string;
  title: string;
  category: 'Website' | 'App' | 'AI' | 'Branding' | 'Graphics';
  image: string;
  description: string;
  technologies: string[];
  duration: string;
  budget: string;
  review: { text: string; author: string; role: string; rating: number };
  liveUrl: string;
  githubUrl: string;
};

export const projects: Project[] = projectsRaw.items as Project[];
