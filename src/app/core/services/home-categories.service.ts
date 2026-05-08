import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import type { HomeCategory, ApiResponse } from '../models/cms.models';

@Injectable({ providedIn: 'root' })
export class HomeCategoriesService {
  private base = `${environment.apiUrl}/admin/home-categories`;
  constructor(private http: HttpClient) {}

  list(filters: Record<string, string> = {}) {
    const params = new URLSearchParams(filters as any).toString();
    return this.http.get<{ success: boolean; data: HomeCategory[] }>(`${this.base}${params ? '?' + params : ''}`);
  }
  get(id: string) { return this.http.get<ApiResponse<HomeCategory>>(`${this.base}/${id}`); }
  create(payload: Partial<HomeCategory>) { return this.http.post<ApiResponse<HomeCategory>>(this.base, payload); }
  update(id: string, payload: Partial<HomeCategory>) { return this.http.put<ApiResponse<HomeCategory>>(`${this.base}/${id}`, payload); }
  delete(id: string) { return this.http.delete<ApiResponse<null>>(`${this.base}/${id}`); }
}
