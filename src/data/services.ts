import {
  Globe,
  ShoppingCart,
  BrainCircuit,
  Server,
  Smartphone,
  Palette,
  PenTool,
  Sparkles,
  LayoutDashboard,
  Users,
  Briefcase,
  Rocket,
  Building2,
  Code2,
  Workflow,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import rawServices from '@/content/services.json';

export type Service = {
  id: string;
  title: string;
  icon: LucideIcon;
  blurb: string;
  description: string;
  features: string[];
  startingPrice: number;
};

const iconMap: Record<string, LucideIcon> = {
  Globe,
  ShoppingCart,
  BrainCircuit,
  Server,
  Smartphone,
  Palette,
  PenTool,
  Sparkles,
  LayoutDashboard,
  Users,
  Briefcase,
  Rocket,
  Building2,
  Code2,
  Workflow,
};

export const services: Service[] = (rawServices.items as Array<Omit<Service, 'icon'> & { icon: string }>).map((s) => ({
  ...s,
  icon: iconMap[s.icon] ?? Globe,
}));
