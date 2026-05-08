import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIf, NgFor, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToursService } from '../../../core/services/tours.service';
import { ImgUrlPipe } from '../../../core/pipes/img-url.pipe';
import type { Tour } from '../../../core/models/cms.models';

@Component({
  selector: 'app-tours-list',
  standalone: true,
  imports: [RouterLink, NgIf, NgFor, DecimalPipe, FormsModule, ImgUrlPipe],
  templateUrl: './tours-list.component.html',
})
export class ToursListComponent implements OnInit {
  tours: Tour[] = [];
  loading = true;
  error = '';
  search = '';
  statusFilter = '';
  page = 1;
  totalPages = 1;
  total = 0;

  constructor(private toursSvc: ToursService) {}

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.toursSvc.list({ page: this.page, limit: 20, search: this.search, status: this.statusFilter }).subscribe({
      next: (res) => {
        this.tours = res.data;
        this.totalPages = res.pagination.pages;
        this.total = res.pagination.total;
        this.loading = false;
      },
      error: () => { this.error = 'Failed to load tours.'; this.loading = false; },
    });
  }

  onSearch() { this.page = 1; this.load(); }

  delete(id: string, title: string) {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    this.toursSvc.delete(id).subscribe({ next: () => this.load(), error: () => alert('Delete failed.') });
  }

  toggleFeatured(id: string) {
    this.toursSvc.toggleFeatured(id).subscribe({ next: () => this.load() });
  }

  setStatus(id: string, status: 'draft' | 'published') {
    this.toursSvc.setStatus(id, status).subscribe({ next: () => this.load() });
  }
}
