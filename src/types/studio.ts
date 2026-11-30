export interface Studio {
  _id: string;
  title: string;
  category: "Photo Studio" | "Film Stage" | "Podcast Lounge" | "Music Suite" | "Workshop" | string;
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
  createdAt?: string;
}