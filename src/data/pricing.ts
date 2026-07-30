import plansRaw from '@/content/pricing.json';

export type Plan = {
  id: string;
  name: string;
  price: { INR: number; USD: number; EUR: number; GBP: number };
  period: string;
  tagline: string;
  features: string[];
  delivery: string;
  support: string;
  revisions: string;
  hosting: string;
  domain: string;
  ssl: string;
  maintenance: string;
  popular?: boolean;
};

export const plans: Plan[] = plansRaw.items as Plan[];
