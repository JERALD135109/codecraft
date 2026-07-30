import testimonialsRaw from '@/content/testimonials.json';
import faqsRaw from '@/content/faqs.json';

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
  avatar: string;
  source: 'Google' | 'Trustpilot' | 'Clutch' | 'Direct';
};

export const testimonials: Testimonial[] = testimonialsRaw.items as Testimonial[];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = faqsRaw.items as Faq[];
