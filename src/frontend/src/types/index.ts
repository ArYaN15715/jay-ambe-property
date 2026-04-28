export type PropertyCategory = "Residential" | "Commercial" | "Investment";
export type PropertyStatus = "For Sale" | "For Rent";

export interface PropertyContact {
  phone: string;
  whatsapp: string;
}

export interface Property {
  id: number;
  title: string;
  price: string;
  location: string;
  area: string;
  category: PropertyCategory;
  status: PropertyStatus;
  beds?: number;
  sqft: string;
  image: string;
  badge?: string;
  description?: string;
  amenities?: string[];
  floor?: string;
  facing?: string;
  possession?: string;
  contact?: PropertyContact;
}

export interface Testimonial {
  id: number;
  text: string;
  author: string;
  role: string;
  rating: number;
}

export interface Service {
  id: number;
  title: string;
  icon: string;
  description: string;
}

export interface ProcessStep {
  id: number;
  step: number;
  title: string;
  description: string;
}
