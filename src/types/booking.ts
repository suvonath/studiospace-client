export type BookingStatus = "Pending" | "Confirmed" | "Cancelled";

export interface Booking {
  _id: string;
  studioId: string;
  studioTitle: string;
  studioImage: string;
  studioLocation: string;
  hourlyRate: number;
  date: string;
  startTime: string;
  endTime: string;
  totalAmount: number;
  note?: string;
  status: BookingStatus;
  renterName: string;
  renterEmail: string;
  ownerId: string;
  ownerEmail: string;
  createdAt: string;
}

export interface BookingInput {
  studioId: string;
  date: string;
  startTime: string;
  endTime: string;
  note?: string;
}
