export interface EventModel {
  id: string;
  title: string;
  description?: string;
  datetime: string;
  venue: string;
  price: number;
  totalSeats: number;
  image?: string; 
  bookedSeats?: number;
}
