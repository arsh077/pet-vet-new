export interface Testimonial {
  id: number;
  text: string;
  author: string;
  title?: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  petName: string;
  message: string;
  date: string;
  status: 'New' | 'Contacted' | 'Closed';
}

export interface NavItem {
  label: string;
  href: string;
}