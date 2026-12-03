// One item a service page covers, shown as a card
export interface ServiceTopic {
  title: string;
  description: string;
  iconName: string; // Used to look up the Lucide icon dynamically
}

// One dropdown entry under Services; it gets its own page at services/<id>.html
export interface ServiceGroup {
  id: string;
  title: string;
  tagline: string;
  intro: string;
  topicsHeading: string;
  iconName: string;
  // An alternative to the shared building banner, with widths 800 and 1600
  bannerImage?: string;
  topics: ServiceTopic[];
  showPropertyTypes?: boolean;
}

// A Tamil Nadu landmark in the home page background, with the credit its photo's licence asks for
export interface PlaceItem {
  id: string;
  location: string;
  title: string;
  description: string;
  image: string; // path under public/ without the width or extension (see Photo.tsx), relative to the site root
  imageAlt: string;
  badge?: string;
  credit: { author: string; url: string; license: string; licenseUrl: string };
}

// A kind of work in the "our work across Tamil Nadu" section, shown as one tab
export interface WorkKind {
  id: string;
  title: string;
  blurb: string;
  iconName: string;
}

// A city on that section's map where a kind of work is done, with a short description and a photo that illustrates the work
export interface WorkSite {
  id: string;
  kind: string; // the id of its WorkKind
  district: string; // the id of the district the city lies in (tamilNaduDistricts.ts)
  location: string;
  title: string;
  description: string;
  image: string; // path under public/ without the width or extension (see Photo.tsx), relative to the site root
  imageAlt: string;
}

// A question and its answer, shown on the home page and given to search engines
export interface FaqItem {
  question: string;
  answer: string;
}

export interface PropertyTypeItem {
  id: string;
  name: string;
  description: string;
  iconName: string;
}

export interface TrustItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface HowItWorksStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface ContactFormData {
  name: string;
  country: string;
  propertyLocation: string;
  serviceRequired: string;
  message: string;
}
