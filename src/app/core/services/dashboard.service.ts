import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import type { DashboardStats, ApiResponse } from '../models/cms.models';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private base = `${environment.apiUrl}/admin/dashboard`;
  constructor(private http: HttpClient) {}

  getStats() {
    return this.http.get<ApiResponse<DashboardStats>>(`${this.base}/stats`);
  }
}
