import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import type { TourEnquiry, ContactEnquiry, ApiResponse, PaginatedResponse } from '../models/cms.models';

@Injectable({ providedIn: 'root' })
export class EnquiriesService {
  private base = `${environment.apiUrl}/admin/enquiries`;
  constructor(private http: HttpClient) {}

  listTourEnquiries(filters: Record<string, string | number> = {}) {
    let params = new HttpParams().set('type', 'tour');
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== null && v !== undefined && v !== '') params = params.set(k, String(v));
    });
    return this.http.get<PaginatedResponse<TourEnquiry>>(this.base, { params });
  }

  listContactEnquiries(filters: Record<string, string | number> = {}) {
    let params = new HttpParams().set('type', 'contact');
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== null && v !== undefined && v !== '') params = params.set(k, String(v));
    });
    return this.http.get<PaginatedResponse<ContactEnquiry>>(this.base, { params });
  }

  deleteTourEnquiry(id: string) {
    return this.http.delete<ApiResponse<null>>(`${this.base}/${id}?type=tour`);
  }

  deleteContactEnquiry(id: string) {
    return this.http.delete<ApiResponse<null>>(`${this.base}/${id}?type=contact`);
  }
}
