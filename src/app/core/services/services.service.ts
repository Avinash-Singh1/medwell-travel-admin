import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import type { CmsService, ApiResponse, PaginatedResponse } from '../models/cms.models';

@Injectable({ providedIn: 'root' })
export class ServicesService {
  private base = `${environment.apiUrl}/admin/services`;
  constructor(private http: HttpClient) {}

  list(filters: Record<string, string | number> = {}) {
    let params = new HttpParams();
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== null && v !== undefined && v !== '') params = params.set(k, String(v));
    });
    return this.http.get<PaginatedResponse<CmsService>>(this.base, { params });
  }

  get(id: string) {
    return this.http.get<ApiResponse<CmsService>>(`${this.base}/${id}`);
  }

  create(payload: Partial<CmsService>) {
    return this.http.post<ApiResponse<CmsService>>(this.base, payload);
  }

  update(id: string, payload: Partial<CmsService>) {
    return this.http.put<ApiResponse<CmsService>>(`${this.base}/${id}`, payload);
  }

  delete(id: string) {
    return this.http.delete<ApiResponse<null>>(`${this.base}/${id}`);
  }
}
