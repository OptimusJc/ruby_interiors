import { StaticImageData } from "next/image";

export interface Product {
  id: number;
  attributes: { subCategory: string };
  price: number;
  title: string;
  productDescription: string;
  functionTitle: string;
  functionDescription: string;
  image: any;
  optionalImages?: string[];
  swatches?: Swatches;
}

export type ProductSlug = Product["attributes"];

export interface Blogs {
  title: any;
  date?: string;
  description?: any;
  id?: number;
  url: string;
  status?: string;
}

export interface OptionalImages {
  id: any;
  attributes: {
    name: string;
    url: string;
  };
}

export interface Swatches {
  data: any[];
}

export interface PortfolioType {
  id?: number;
  title: string;
  description: string;
  image: {
    data: {
      attributes: {
        name: string;
        url: string;
      };
    };
  };
}

export interface Testimony {
  author_name: string;
  text: string;
  /** Star rating; only Google reviews have one. */
  rating?: number;
  /** Where it came from: "Google review", or the author's role. */
  source?: string;
}

export interface ContactType {
  location: string;
  contact1: string;
  contact2: string;
  email: string;
  whatsapp?: string | null;
  mapUrl?: string | null;
  address?: string | null;
  operatingHours: {
    sundays: string;
    weekdays: string;
    saturdays: string;
  };
}

export type Service = {
  url: StaticImageData | string;
  href: string;
  description: string;
  title: string;
};

export type FormData = {
  firstName: string;
  lastName: string;
  contact: string;
  email: string;
  message: string;
  token?: string; // reCAPTCHA token
  preferredContact?: "phone" | "whatsapp" | "email";
  website?: string; // honeypot, left empty by real visitors
};

