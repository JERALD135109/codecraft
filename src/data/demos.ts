import demoTemplatesRaw from '@/content/demos.json';

export type DemoTemplate = {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
};

export const demoTemplates: DemoTemplate[] = demoTemplatesRaw.items as DemoTemplate[];
