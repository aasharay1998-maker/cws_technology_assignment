import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription, interval } from 'rxjs';
import { EventService } from '../../services/event.service';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnDestroy {
  totalEvents = 0;
  totalBookings = 0;
  eventsList: any[] = [];
  registeredToday = 0;

  private sub = new Subscription();

  constructor(private eventService: EventService, private bookingService: BookingService) {}

  ngOnInit(): void {
    this.sub.add(this.eventService.events$.subscribe(ev => {
      this.eventsList = ev;
      this.totalEvents = ev.length;
      this.recalc();
    }));

    this.sub.add(this.bookingService.bookings$.subscribe(b => {
      this.totalBookings = b.length;
      this.recalc();
    }));

    const t = interval(1000).subscribe(() => this.recalc());
    this.sub.add(t);
  }

  recalc() {
    const now = new Date();
    const bookings = (this.bookingService as any).bookingsSubject?.value || [];
    this.registeredToday = bookings.filter((b: any) => new Date(b.createdAt).toDateString() === now.toDateString()).length;
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}
