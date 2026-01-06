import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { EventModel } from '../models/event.model';

@Injectable({ providedIn: 'root' })
export class EventService {
  private storageKey = 'events_v1';
  private eventsSubject = new BehaviorSubject<EventModel[]>(this.load());
  events$ = this.eventsSubject.asObservable();

  private load(): EventModel[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private save() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.eventsSubject.value));
  }

  createEvent(ev: Partial<EventModel>) {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    const event: EventModel = {
      id,
      title: ev.title || 'Untitled',
      description: ev.description || '',
      datetime: ev.datetime || new Date().toISOString(),
      venue: ev.venue || '',
      price: Number(ev.price) || 0,
      totalSeats: Number(ev.totalSeats) || 0,
      image: ev.image,
      bookedSeats: 0
    };
    const arr = [event, ...this.eventsSubject.value];
    this.eventsSubject.next(arr);
    this.save();
    return event;
  }

  getById(id: string) {
    return this.eventsSubject.value.find(e => e.id === id);
  }

  increaseBookedSeats(eventId: string, seats: number) {
    const arr = this.eventsSubject.value.map(e => {
      if (e.id === eventId) {
        e.bookedSeats = (e.bookedSeats || 0) + seats;
      }
      return e;
    });
    this.eventsSubject.next(arr);
    this.save();
  }
}
