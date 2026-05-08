import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import type { Media, ApiResponse, PaginatedResponse } from '../models/cms.models';

@Injectable({ providedIn: 'root' })
export class MediaService {
  private base = `${environment.apiUrl}/admin/media`;
  constructor(private http: HttpClient) {}

  upload(file: File, altText = '') {
    const form = new FormData();
    form.append('image', file);
    form.append('altText', altText);
    return this.http.post<ApiResponse<Media>>(`${this.base}/upload`, form);
  }

  list(page = 1, limit = 30) {
    const params = new HttpParams().set('page', page).set('limit', limit);
    return this.http.get<PaginatedResponse<Media>>(this.base, { params });
  }

  delete(id: string) {
    return this.http.delete<ApiResponse<null>>(`${this.base}/${id}`);
  }
}
