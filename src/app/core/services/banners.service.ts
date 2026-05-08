import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import type { Banner, ApiResponse } from '../models/cms.models';

@Injectable({ providedIn: 'root' })
export class BannersService {
  private base = `${environment.apiUrl}/admin/banners`;
  constructor(private http: HttpClient) {}

  list(filters: Record<string, string> = {}) {
    let params = new HttpParams();
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== '') params = params.set(k, v);
    });
    return this.http.get<ApiResponse<Banner[]>>(this.base, { params });
  }

  get(id: string) {
    return this.http.get<ApiResponse<Banner>>(`${this.base}/${id}`);
  }

  create(payload: Partial<Banner>) {
    return this.http.post<ApiResponse<Banner>>(this.base, payload);
  }

  update(id: string, payload: Partial<Banner>) {
    return this.http.put<ApiResponse<Banner>>(`${this.base}/${id}`, payload);
  }

  delete(id: string) {
    return this.http.delete<ApiResponse<null>>(`${this.base}/${id}`);
  }

  toggleActive(id: string) {
    return this.http.patch<ApiResponse<Banner>>(`${this.base}/${id}/toggle`, {});
  }

  reorder(items: { _id: string; order: number }[]) {
    return this.http.patch<ApiResponse<null>>(`${this.base}/reorder`, items);
  }
}
