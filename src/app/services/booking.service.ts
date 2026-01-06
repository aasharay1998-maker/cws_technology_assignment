import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { BookingModel } from '../models/booking.model';
import { EventService } from './event.service';
import { toDataURL } from 'qrcode';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private storageKey = 'bookings_v1';
  private bookingsSubject = new BehaviorSubject<BookingModel[]>(this.load());
  bookings$ = this.bookingsSubject.asObservable();

  constructor(private eventService: EventService) {}

  private load(): BookingModel[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private save() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.bookingsSubject.value));
  }

  async createBooking(b: Partial<BookingModel>): Promise<BookingModel> {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    const booking: BookingModel = {
      id,
      eventId: b.eventId!,
      name: b.name || 'Anonymous',
      email: b.email || '',
      seats: Number(b.seats) || 1,
      createdAt: new Date().toISOString(),
      qrDataUrl: ''
    };

    const payload = { eventId: booking.eventId, name: booking.name, ticketId: booking.id };
    try {
      booking.qrDataUrl = await toDataURL(JSON.stringify(payload));
    } catch (err) {
      booking.qrDataUrl = '';
    }

    const arr = [booking, ...this.bookingsSubject.value];
    this.bookingsSubject.next(arr);
    this.save();

    this.eventService.increaseBookedSeats(booking.eventId, booking.seats);

    return booking;
  }

  getById(id: string) {
    return this.bookingsSubject.value.find(b => b.id === id);
  }
}
