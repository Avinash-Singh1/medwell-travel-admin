import { Pipe, PipeTransform } from '@angular/core';
import { environment } from '../../../environments/environment';

const BACKEND_BASE = environment.apiUrl.replace(/\/api$/, ''); // http://localhost:5000
const FRONTEND_BASE = environment.frontendUrl;                 // http://localhost:4200

@Pipe({ name: 'imgUrl', standalone: true, pure: true })
export class ImgUrlPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    if (!value) return `${FRONTEND_BASE}/assets/img/placeholder.jpg`;

    // Localhost URL — re-resolve using the correct base
    if (/^https?:\/\/localhost/i.test(value)) {
      try {
        const path = new URL(value).pathname;
        if (path.startsWith('/uploads/')) return `${BACKEND_BASE}${path}`;
        return `${FRONTEND_BASE}${path}`;
      } catch { return value; }
    }

    // Already absolute URL — return as-is
    if (/^https?:\/\//i.test(value)) return value;

    // Backend upload path
    if (value.startsWith('/uploads/') || value.startsWith('uploads/')) {
      const p = value.startsWith('/') ? value : `/${value}`;
      return `${BACKEND_BASE}${p}`;
    }

    // Frontend asset path (assets/img/... or /assets/img/...)
    const p = value.startsWith('/') ? value : `/${value}`;
    return `${FRONTEND_BASE}${p}`;
  }
}
