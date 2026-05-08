import { Component, OnInit } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { MediaService } from '../../core/services/media.service';
import { ImgUrlPipe } from '../../core/pipes/img-url.pipe';
import type { Media } from '../../core/models/cms.models';

@Component({
  selector: 'app-media',
  standalone: true,
  imports: [NgIf, NgFor, ImgUrlPipe],
  templateUrl: './media.component.html',
})
export class MediaComponent implements OnInit {
  media: Media[] = [];
  loading = true;
  uploading = false;
  error = '';
  page = 1;
  totalPages = 1;
  total = 0;

  constructor(private svc: MediaService) {}
  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.svc.list(this.page, 30).subscribe({
      next: (r) => { this.media = r.data; this.totalPages = r.pagination.pages; this.total = r.pagination.total; this.loading = false; },
      error: () => { this.error = 'Load failed.'; this.loading = false; },
    });
  }

  onFiles(event: Event) {
    const files = Array.from((event.target as HTMLInputElement).files ?? []);
    if (!files.length) return;
    this.uploading = true;
    let done = 0;
    files.forEach((file) => {
      this.svc.upload(file).subscribe({
        next: () => { done++; if (done === files.length) { this.uploading = false; this.page = 1; this.load(); } },
        error: () => { done++; this.error = 'One or more uploads failed.'; if (done === files.length) { this.uploading = false; this.load(); } },
      });
    });
  }

  delete(id: string, name: string) {
    if (!confirm(`Delete "${name}"?`)) return;
    this.svc.delete(id).subscribe({ next: () => this.load() });
  }

  copyUrl(url: string) {
    navigator.clipboard.writeText(url);
  }

  formatSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
}
