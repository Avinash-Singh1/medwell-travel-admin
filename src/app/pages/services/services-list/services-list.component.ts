import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ServicesService } from '../../../core/services/services.service';
import type { CmsService } from '../../../core/models/cms.models';

@Component({ selector: 'app-services-list', standalone: true, imports: [RouterLink, NgIf, NgFor, FormsModule], templateUrl: './services-list.component.html' })
export class ServicesListComponent implements OnInit {
  services: CmsService[] = [];
  loading = true; error = ''; total = 0; page = 1; totalPages = 1; search = '';
  constructor(private svc: ServicesService) {}
  ngOnInit() { this.load(); }
  load() {
    this.loading = true;
    this.svc.list({ page: this.page, limit: 20, search: this.search }).subscribe({
      next: (r) => { this.services = r.data; this.total = r.pagination.total; this.totalPages = r.pagination.pages; this.loading = false; },
      error: () => { this.error = 'Load failed.'; this.loading = false; },
    });
  }
  delete(id: string, title: string) {
    if (!confirm(`Delete "${title}"?`)) return;
    this.svc.delete(id).subscribe({ next: () => this.load() });
  }
}
