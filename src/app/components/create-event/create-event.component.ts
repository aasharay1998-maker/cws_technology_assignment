import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { EventService } from '../../services/event.service';

@Component({
  selector: 'app-create-event',
  templateUrl: './create-event.component.html',
  styleUrls: ['./create-event.component.css']
})
export class CreateEventComponent {
  title = '';
  description = '';
  datetime = '';
  venue = '';
  price: number | null = null;
  totalSeats: number | null = null;
  imageData: string | null = null;
  dateerrormessage = "";
  disableSubmit = true;

  constructor(private eventService: EventService, private router: Router) {}

  onFileChange(ev: any) {
    const file = ev.target.files && ev.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => this.imageData = reader.result as string;
    reader.readAsDataURL(file);
  }
   
  validateDate(): boolean {
    const selectedDate = new Date(this.datetime);
    const currentDate = new Date();
    if (selectedDate < currentDate) {
      this.dateerrormessage = 'Event date and time must be in the future.';
      return false;
    }
    this.dateerrormessage = '';
    this.disableSubmit = false;
    return true;
  }

  submit() {
    if (!this.validateDate()) {
      return;
    }
    const e = this.eventService.createEvent({
      title: this.title,
      description: this.description,
      datetime: this.datetime,
      venue: this.venue,
      price: this.price || 0,
      totalSeats: this.totalSeats || 0,
      image: this.imageData || undefined
    })
    
    this.router.navigate(['/events', e.id]);
  }

}
