export interface Review {
  _id: string;
  studioId: string;
  userId: string;
  userName: string;
  userImage?: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface ReviewInput {
  studioId: string;
  rating: number;
  comment: string;
}

export interface RatingTotals {
  rating: number;
  reviewCount: number;
}
