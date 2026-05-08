import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import type { Tour, ApiResponse, PaginatedResponse } from '../models/cms.models';

@Injectable({ providedIn: 'root' })
export class ToursService {
  private base = `${environment.apiUrl}/admin/tours`;
  constructor(private http: HttpClient) {}

  list(filters: Record<string, string | number> = {}) {
    let params = new HttpParams();
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== null && v !== undefined && v !== '') params = params.set(k, String(v));
    });
    return this.http.get<PaginatedResponse<Tour>>(this.base, { params });
  }

  get(id: string) {
    return this.http.get<ApiResponse<Tour>>(`${this.base}/${id}`);
  }

  create(payload: Partial<Tour>) {
    return this.http.post<ApiResponse<Tour>>(this.base, payload);
  }

  update(id: string, payload: Partial<Tour>) {
    return this.http.put<ApiResponse<Tour>>(`${this.base}/${id}`, payload);
  }

  delete(id: string) {
    return this.http.delete<ApiResponse<null>>(`${this.base}/${id}`);
  }

  setStatus(id: string, status: 'draft' | 'published') {
    return this.http.patch<ApiResponse<Tour>>(`${this.base}/${id}/status`, { status });
  }

  toggleFeatured(id: string) {
    return this.http.patch<ApiResponse<Tour>>(`${this.base}/${id}/featured`, {});
  }

  getDetails(id: string) {
    return this.http.get<ApiResponse<any>>(`${this.base}/${id}/details`);
  }

  saveDetails(id: string, payload: any) {
    return this.http.put<ApiResponse<any>>(`${this.base}/${id}/details`, payload);
  }
}
