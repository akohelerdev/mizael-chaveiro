import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  id: number;
  title: string;
  items: string[];
  image: string;
  icon: LucideIcon;
  whatsappMessage: string;
  link?: string;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  text: string;
  rating: number;
  image: string;
  ownerReply?: string;
}

export interface Stat {
  id: number;
  value: string;
  label: string;
  icon: LucideIcon;
}

export interface FaqItem {
  question: string;
  answer: string;
}