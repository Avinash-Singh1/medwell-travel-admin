import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import type { HomeDestination, ApiResponse } from '../models/cms.models';

@Injectable({ providedIn: 'root' })
export class HomeDestinationsService {
  private base = `${environment.apiUrl}/admin/home-destinations`;
  constructor(private http: HttpClient) {}

  list(filters: Record<string, string> = {}) {
    const params = new URLSearchParams(filters as any).toString();
    return this.http.get<{ success: boolean; data: HomeDestination[] }>(`${this.base}${params ? '?' + params : ''}`);
  }
  get(id: string) { return this.http.get<ApiResponse<HomeDestination>>(`${this.base}/${id}`); }
  create(payload: Partial<HomeDestination>) { return this.http.post<ApiResponse<HomeDestination>>(this.base, payload); }
  update(id: string, payload: Partial<HomeDestination>) { return this.http.put<ApiResponse<HomeDestination>>(`${this.base}/${id}`, payload); }
  delete(id: string) { return this.http.delete<ApiResponse<null>>(`${this.base}/${id}`); }
}
