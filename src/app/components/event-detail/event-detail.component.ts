import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EventService } from '../../services/event.service';
import { BookingService } from '../../services/booking.service';
import { EventModel } from '../../models/event.model';

@Component({
  selector: 'app-event-detail',
  templateUrl: './event-detail.component.html',
  styleUrls: ['./event-detail.component.css']
})
export class EventDetailComponent implements OnInit {
  event?: EventModel;
  name = '';
  email = '';
  seats = 1;
  loading = false;
  error = '';

  constructor(private route: ActivatedRoute, private eventService: EventService, private bookingService: BookingService, private router: Router) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.event = this.eventService.getById(id) as EventModel | undefined;
  }

  async book() {
    if (!this.event) return;
    const remaining = this.remainingSeats;
    if (this.seats <= 0 || this.seats > remaining) {
      this.error = 'Invalid number of seats';
      return;
    }
    this.loading = true;
    this.error = '';
    try {
      const booking = await this.bookingService.createBooking({ eventId: this.event.id, name: this.name, email: this.email, seats: this.seats });
      this.router.navigate(['/booking', booking.id]);
    } catch (err) {
      this.error = 'Booking failed';
    } finally {
      this.loading = false;
    }
  }

  get remainingSeats(): number {
    if (!this.event) return 0;
    return (this.event.totalSeats || 0) - (this.event.bookedSeats || 0);
  }

}
