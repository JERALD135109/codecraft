import studentProjectsRaw from '@/content/studentProjects.json';

export type StudentProject = {
  id: string;
  title: string;
  student: string;
  college: string;
  category: 'Web' | 'App' | 'AI' | 'SaaS' | 'Backend';
  image: string;
  description: string;
  technologies: string[];
  duration: string;
  mentor: string;
  githubUrl: string;
  liveUrl: string;
  award?: string;
};

export const studentProjects: StudentProject[] = studentProjectsRaw.items as StudentProject[];
