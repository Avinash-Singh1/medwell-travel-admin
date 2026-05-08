import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivitiesService } from '../../../core/services/activities.service';
import { ImgUrlPipe } from '../../../core/pipes/img-url.pipe';
import type { Activity } from '../../../core/models/cms.models';

@Component({
  selector: 'app-activities-list',
  standalone: true,
  imports: [RouterLink, NgIf, NgFor, FormsModule, ImgUrlPipe],
  templateUrl: './activities-list.component.html',
})
export class ActivitiesListComponent implements OnInit {
  activities: Activity[] = [];
  loading = true;
  error = '';
  search = '';
  page = 1;
  totalPages = 1;
  total = 0;

  constructor(private svc: ActivitiesService) {}
  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.svc.list({ page: this.page, limit: 20, search: this.search }).subscribe({
      next: (res) => { this.activities = res.data; this.totalPages = res.pagination.pages; this.total = res.pagination.total; this.loading = false; },
      error: () => { this.error = 'Failed to load activities.'; this.loading = false; },
    });
  }

  delete(id: string, title: string) {
    if (!confirm(`Delete "${title}"?`)) return;
    this.svc.delete(id).subscribe({ next: () => this.load() });
  }
}
