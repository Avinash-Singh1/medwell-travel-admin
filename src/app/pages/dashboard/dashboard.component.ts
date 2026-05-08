import { Component, OnInit } from '@angular/core';
import { NgIf } from '@angular/common';
import { DashboardService } from '../../core/services/dashboard.service';
import type { DashboardStats } from '../../core/models/cms.models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [NgIf],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
  stats: DashboardStats | null = null;
  loading = true;
  error = '';

  constructor(private dashboardSvc: DashboardService) {}

  ngOnInit() {
    this.dashboardSvc.getStats().subscribe({
      next: (res) => { this.stats = res.data; this.loading = false; },
      error: () => { this.error = 'Failed to load stats.'; this.loading = false; },
    });
  }
}
