export interface BookingModel {
  id: string;
  eventId: string;
  name: string;
  email: string;
  seats: number;
  createdAt: string; 
  qrDataUrl?: string;
}
