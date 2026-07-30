import blogPostsRaw from '@/content/blog.json';
import technologiesRaw from '@/content/technologies.json';
import statsRaw from '@/content/stats.json';
import currenciesRaw from '@/content/currencies.json';

export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  authorRole: string;
  date: string;
  readingTime: string;
  image: string;
};

export const blogPosts: BlogPost[] = blogPostsRaw.items as BlogPost[];

export type Tech = { name: string; group: string };

export const technologies: Tech[] = technologiesRaw.items as Tech[];

export const stats = statsRaw.items as { label: string; value: number; suffix: string }[];

export type Currency = {
  code: string;
  symbol: string;
  rate: number;
  name: string;
};

export const currencies: Currency[] = currenciesRaw.items as Currency[];
