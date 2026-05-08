import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { QuillModule } from 'ngx-quill';
import { ActivitiesService } from '../../../core/services/activities.service';
import { MediaService } from '../../../core/services/media.service';

@Component({
  selector: 'app-activity-form',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, RouterLink, QuillModule],
  templateUrl: './activity-form.component.html',
})
export class ActivityFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  form = this.fb.group({
    title: ['', Validators.required],
    imageSrc: [''],
    imageAlt: [''],
    price: [''],
    currency: ['₹'],
    per: ['person'],
    duration: [''],
    buttonText: ['Book Now'],
    description: [''],
    status: ['published'],
    isFeatured: [false],
  });

  editId: string | null = null;
  loading = false;
  saving = false;
  error = '';
  success = '';
  uploadingImage = false;

  quillModules = { toolbar: [['bold', 'italic'], [{ list: 'bullet' }], ['clean']] };

  constructor(
    private svc: ActivitiesService,
    private mediaSvc: MediaService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.editId = this.route.snapshot.paramMap.get('id');
    if (this.editId) {
      this.loading = true;
      this.svc.get(this.editId).subscribe({
        next: (res) => { this.form.patchValue(res.data as any); this.loading = false; },
        error: () => { this.error = 'Failed to load.'; this.loading = false; },
      });
    }
  }

  onImageFile(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.uploadingImage = true;
    this.mediaSvc.upload(file).subscribe({
      next: (res) => { this.form.patchValue({ imageSrc: res.data.fullUrl }); this.uploadingImage = false; },
      error: () => { this.error = 'Upload failed.'; this.uploadingImage = false; },
    });
  }

  submit() {
    if (this.form.invalid) return;
    this.saving = true;
    this.error = '';
    const obs = this.editId
      ? this.svc.update(this.editId, this.form.value as any)
      : this.svc.create(this.form.value as any);
    obs.subscribe({
      next: () => { this.success = 'Saved!'; this.saving = false; setTimeout(() => this.router.navigate(['/admin/activities']), 800); },
      error: (err) => { this.error = err?.error?.message ?? 'Save failed.'; this.saving = false; },
    });
  }
}
