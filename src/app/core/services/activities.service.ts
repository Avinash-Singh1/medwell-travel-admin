import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import type { Activity, ApiResponse, PaginatedResponse } from '../models/cms.models';

@Injectable({ providedIn: 'root' })
export class ActivitiesService {
  private base = `${environment.apiUrl}/admin/activities`;
  constructor(private http: HttpClient) {}

  list(filters: Record<string, string | number> = {}) {
    let params = new HttpParams();
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== null && v !== undefined && v !== '') params = params.set(k, String(v));
    });
    return this.http.get<PaginatedResponse<Activity>>(this.base, { params });
  }

  get(id: string) {
    return this.http.get<ApiResponse<Activity>>(`${this.base}/${id}`);
  }

  create(payload: Partial<Activity>) {
    return this.http.post<ApiResponse<Activity>>(this.base, payload);
  }

  update(id: string, payload: Partial<Activity>) {
    return this.http.put<ApiResponse<Activity>>(`${this.base}/${id}`, payload);
  }

  delete(id: string) {
    return this.http.delete<ApiResponse<null>>(`${this.base}/${id}`);
  }
}
