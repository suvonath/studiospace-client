export type StudioCategory =
  | "Photo Studio"
  | "Film Stage"
  | "Podcast Lounge"
  | "Music Suite"
  | "Workshop";

export const STUDIO_CATEGORIES: StudioCategory[] = [
  "Photo Studio",
  "Film Stage",
  "Podcast Lounge",
  "Music Suite",
  "Workshop",
];

export interface Studio {
  _id: string;
  title: string;
  category: StudioCategory | string;
  hourlyRate: number;
  securityDeposit?: number;
  maxCapacity: number;
  location: string;
  imageUrl: string;
  gallery?: string[];
  amenities: string[];
  overview: string;
  rating: number;
  reviewCount?: number;
  ownerName: string;
  ownerEmail: string;
  ownerId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type StudioInput = Omit<
  Studio,
  "_id" | "rating" | "reviewCount" | "ownerName" | "ownerEmail" | "ownerId" | "createdAt" | "updatedAt"
>;
