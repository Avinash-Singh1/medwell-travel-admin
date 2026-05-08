import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import type { AdminUser, AuthResponse } from '../models/cms.models';

const TOKEN_KEY = 'admin_jwt';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = environment.apiUrl;
  currentAdmin = signal<AdminUser | null>(null);

  constructor(private http: HttpClient, private router: Router) {
    this.restoreSession();
  }

  login(email: string, password: string) {
    return this.http
      .post<AuthResponse>(`${this.apiUrl}/admin/auth/login`, { email, password })
      .pipe(
        tap((res) => {
          if (res.success) {
            localStorage.setItem(TOKEN_KEY, res.token);
            this.currentAdmin.set(res.admin);
          }
        })
      );
  }

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    this.currentAdmin.set(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  private restoreSession() {
    const token = this.getToken();
    if (!token) return;
    this.http
      .get<{ success: boolean; admin: AdminUser }>(`${this.apiUrl}/admin/auth/me`)
      .subscribe({
        next: (res) => this.currentAdmin.set(res.admin),
        error: () => this.logout(),
      });
  }
}
