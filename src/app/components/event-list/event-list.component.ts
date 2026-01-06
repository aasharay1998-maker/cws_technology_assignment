import { Component, OnInit } from '@angular/core';
import { EventService } from '../../services/event.service';
import { EventModel } from '../../models/event.model';

@Component({
  selector: 'app-event-list',
  templateUrl: './event-list.component.html',
  styleUrls: ['./event-list.component.css']
})
export class EventListComponent implements OnInit {
  events: EventModel[] = [];
  filtered: EventModel[] = [];
  query = '';
  venue = '';
  minPrice: number | null = null;
  maxPrice: number | null = null;
  page = 1;
  pageSize = 5;

  constructor(private eventService: EventService) { }

  ngOnInit(): void {
    this.eventService.events$.subscribe(ev => {
      this.events = ev;
      this.applyFilters();
    });
  }

  applyFilters() {
    let list = [...this.events];
    if (this.query) {
      list = list.filter(e => e.title.toLowerCase().includes(this.query.toLowerCase()));
    }
    if (this.venue) {
      list = list.filter(e => e.venue.toLowerCase().includes(this.venue.toLowerCase()));
    }
    if (this.minPrice != null) {
      list = list.filter(e => e.price >= this.minPrice!);
    }
    if (this.maxPrice != null) {
      list = list.filter(e => e.price <= this.maxPrice!);
    }
    this.filtered = list;
    this.page = 1;
  }

  paginated() {
    const start = (this.page - 1) * this.pageSize;
    return this.filtered.slice(start, start + this.pageSize);
  }

  next() { if ((this.page * this.pageSize) < this.filtered.length) this.page++; }
  prev() { if (this.page > 1) this.page--; }

  displayStart(): number {
    if (!this.filtered || this.filtered.length === 0) return 0;
    return ((this.page - 1) * this.pageSize) + 1;
  }

  displayEnd(): number {
    if (!this.filtered) return 0;
    return Math.min(this.page * this.pageSize, this.filtered.length);
  }
}
