import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { ServicesService } from '../../../core/services/services.service';
import { MediaService } from '../../../core/services/media.service';

@Component({ selector: 'app-service-form', standalone: true, imports: [ReactiveFormsModule, NgIf, RouterLink], templateUrl: './service-form.component.html' })
export class ServiceFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  form = this.fb.group({
    title: ['', Validators.required],
    description: [''],
    image: [''],
    price: [0],
    currency: ['INR'],
    duration: [''],
    category: ['other'],
    status: ['published'],
    isFeatured: [false],
    order: [0],
  });
  editId: string | null = null; loading = false; saving = false; error = ''; success = ''; uploading = false;

  constructor(private svc: ServicesService, private mediaSvc: MediaService, private route: ActivatedRoute, private router: Router) {}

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
    obs.subscribe({ next: () => { this.success = 'Saved!'; this.saving = false; setTimeout(() => this.router.navigate(['/admin/services']), 800); }, error: (e) => { this.error = e?.error?.message ?? 'Save failed.'; this.saving = false; } });
  }
}
