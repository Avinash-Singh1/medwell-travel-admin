import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormArray, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgIf, NgFor } from '@angular/common';
import { QuillModule } from 'ngx-quill';
import { ToursService } from '../../../core/services/tours.service';
import { MediaService } from '../../../core/services/media.service';
import { TourDetailsFormComponent } from '../tour-details-form/tour-details-form.component';
import { ImgUrlPipe } from '../../../core/pipes/img-url.pipe';

@Component({
  selector: 'app-tour-form',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, NgIf, NgFor, RouterLink, QuillModule, TourDetailsFormComponent, ImgUrlPipe],
  templateUrl: './tour-form.component.html',
  styleUrl: './tour-form.component.scss',
})
export class TourFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  form = this.fb.group({
    title: ['', Validators.required],
    image: ['', Validators.required],
    rating: [4.5, [Validators.required, Validators.min(0), Validators.max(5)]],
    price: [0, [Validators.required, Validators.min(0)]],
    duration: ['', Validators.required],
    type: [''],
    category: [''],
    state: [''],
    shortDescription: [''],
    description: [''],
    seoTitle: [''],
    seoDescription: [''],
    status: ['published'],
    isFeatured: [false],
    highlights: this.fb.array([]),
    inclusions: this.fb.array([]),
    exclusions: this.fb.array([]),
    tags: this.fb.array([]),
    itinerary: this.fb.array([]),
  });

  editId: string | null = null;
  loading = false;
  saving = false;
  error = '';
  success = '';
  newHighlight = '';
  newInclusion = '';
  newExclusion = '';
  newTag = '';
  uploadingImage = false;
  activeTab: 'basic' | 'details' = 'basic';

  quillModules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ['bold', 'italic', 'underline'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['link'],
      ['clean'],
    ],
  };

  constructor(
    private toursSvc: ToursService,
    private mediaSvc: MediaService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.editId = this.route.snapshot.paramMap.get('id');
    if (this.editId) this.loadTour(this.editId);
  }

  // ── Array getters ──
  get highlights() { return this.form.get('highlights') as FormArray; }
  get inclusions()  { return this.form.get('inclusions')  as FormArray; }
  get exclusions()  { return this.form.get('exclusions')  as FormArray; }
  get tags()        { return this.form.get('tags')        as FormArray; }
  get itinerary()   { return this.form.get('itinerary')   as FormArray; }

  addItem(arr: FormArray, val: string, clear: () => void) {
    if (!val.trim()) return;
    arr.push(this.fb.control(val.trim()));
    clear();
  }
  removeItem(arr: FormArray, i: number) { arr.removeAt(i); }

  addHighlight() { if (!this.newHighlight.trim()) return; this.highlights.push(this.fb.control(this.newHighlight.trim())); this.newHighlight = ''; }
  addInclusion() { if (!this.newInclusion.trim()) return; this.inclusions.push(this.fb.control(this.newInclusion.trim())); this.newInclusion = ''; }
  addExclusion() { if (!this.newExclusion.trim()) return; this.exclusions.push(this.fb.control(this.newExclusion.trim())); this.newExclusion = ''; }
  addTag()       { if (!this.newTag.trim()) return; this.tags.push(this.fb.control(this.newTag.trim())); this.newTag = ''; }

  addDay() {
    this.itinerary.push(this.fb.group({ day: [this.itinerary.length + 1], title: ['', Validators.required], description: [''] }));
  }
  removeDay(i: number) { this.itinerary.removeAt(i); }

  // ── Image upload ──
  onImageFile(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.uploadingImage = true;
    this.mediaSvc.upload(file).subscribe({
      next: (res) => { this.form.patchValue({ image: res.data.fullUrl }); this.uploadingImage = false; },
      error: () => { this.error = 'Image upload failed.'; this.uploadingImage = false; },
    });
  }

  // ── Load existing tour ──
  loadTour(id: string) {
    this.loading = true;
    this.toursSvc.get(id).subscribe({
      next: (res) => {
        const t = res.data;
        // Coerce status to valid enum value (old records may have numeric/boolean values)
        const status = String(t.status).toLowerCase() === 'draft' ? 'draft' : 'published';
        this.form.patchValue({
          title: t.title, image: t.image, rating: t.rating, price: t.price,
          duration: t.duration, type: t.type, category: t.category, state: t.state,
          shortDescription: t.shortDescription, description: t.description,
          seoTitle: t.seoTitle, seoDescription: t.seoDescription,
          status, isFeatured: t.isFeatured,
        });
        t.highlights.forEach((v) => this.highlights.push(this.fb.control(v)));
        t.inclusions.forEach((v)  => this.inclusions.push(this.fb.control(v)));
        t.exclusions.forEach((v)  => this.exclusions.push(this.fb.control(v)));
        t.tags.forEach((v)        => this.tags.push(this.fb.control(v)));
        t.itinerary.forEach((d) =>
          this.itinerary.push(this.fb.group({ day: [d.day], title: [d.title], description: [d.description] }))
        );
        this.loading = false;
      },
      error: () => { this.error = 'Failed to load tour.'; this.loading = false; },
    });
  }

  // ── Submit ──
  submit() {
    if (this.form.invalid) return;
    this.saving = true;
    this.error = '';
    const payload = this.form.getRawValue();
    const obs = this.editId
      ? this.toursSvc.update(this.editId, payload as any)
      : this.toursSvc.create(payload as any);

    obs.subscribe({
      next: () => {
        this.success = `Tour ${this.editId ? 'updated' : 'created'} successfully.`;
        this.saving = false;
        setTimeout(() => this.router.navigate(['/admin/tours']), 800);
      },
      error: (err) => { this.error = err?.error?.message ?? 'Save failed.'; this.saving = false; },
    });
  }
}
