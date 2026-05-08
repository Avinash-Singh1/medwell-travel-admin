import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { BannersService } from '../../../core/services/banners.service';
import { MediaService } from '../../../core/services/media.service';
import { ImgUrlPipe } from '../../../core/pipes/img-url.pipe';

@Component({ selector: 'app-banner-form', standalone: true, imports: [ReactiveFormsModule, NgIf, RouterLink, ImgUrlPipe], templateUrl: './banner-form.component.html' })
export class BannerFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  form = this.fb.group({
    title: ['', Validators.required],
    subtitle: [''],
    price: [''],
    image: ['', Validators.required],
    ctaText: [''],
    ctaLink: [''],
    cta2Text: [''],
    cta2Link: [''],
    cta2IsExternal: [false],
    isActive: [true],
    order: [0],
    page: ['home'],
  });
  editId: string | null = null; loading = false; saving = false; error = ''; success = ''; uploading = false;

  constructor(private svc: BannersService, private mediaSvc: MediaService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    this.editId = this.route.snapshot.paramMap.get('id');
    if (this.editId) {
      this.loading = true;
      this.svc.get(this.editId).subscribe({ next: (r) => { this.form.patchValue(r.data as any); this.loading = false; }, error: () => { this.error = 'Load failed.'; this.loading = false; } });
    }
  }

  onFile(e: Event) {
    const f = (e.target as HTMLInputElement).files?.[0]; if (!f) return;
    this.uploading = true;
    this.mediaSvc.upload(f).subscribe({ next: (r) => { this.form.patchValue({ image: r.data.fullUrl }); this.uploading = false; }, error: () => { this.error = 'Upload failed.'; this.uploading = false; } });
  }

  submit() {
    if (this.form.invalid) return; this.saving = true;
    const obs = this.editId ? this.svc.update(this.editId, this.form.value as any) : this.svc.create(this.form.value as any);
    obs.subscribe({ next: () => { this.success = 'Saved!'; this.saving = false; setTimeout(() => this.router.navigate(['/admin/banners']), 800); }, error: (e) => { this.error = e?.error?.message ?? 'Save failed.'; this.saving = false; } });
  }
}
