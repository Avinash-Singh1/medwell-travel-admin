import { Component, Input, OnInit, inject } from '@angular/core';
import { FormBuilder, FormArray, AbstractControl, FormControl, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';
import { ToursService } from '../../../core/services/tours.service';
import { ImgUrlPipe } from '../../../core/pipes/img-url.pipe';

@Component({
  selector: 'app-tour-details-form',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, NgIf, NgFor, ImgUrlPipe],
  templateUrl: './tour-details-form.component.html',
})
export class TourDetailsFormComponent implements OnInit {
  @Input() tourId!: string;

  private fb = inject(FormBuilder);
  private svc = inject(ToursService);

  loading = false;
  saving = false;
  error = '';
  success = '';

  form = this.fb.group({
    // Breadcrumb
    breadcrumb_bgSrc: [''],
    breadcrumb_title: [''],
    breadcrumb_currentPage: [''],

    // Main content
    mc_imageSrc: [''],
    mc_innerImageSrc: [''],
    mc_tag: [''],
    mc_tagLink: [''],
    mc_rating: [''],
    mc_title: [''],

    // Basic Information
    bi_title: [''],
    bi_paragraph: [''],

    // Blockquote
    bq_text: [''],
    bq_cite: [''],

    // Sustainable Traveler
    st_title: [''],
    st_paragraph: [''],

    // Highlights
    hl_title: [''],
  });

  // Dynamic arrays
  paragraphs = this.fb.array<ReturnType<FormBuilder['control']>>([]);
  additionalParagraphs = this.fb.array<ReturnType<FormBuilder['control']>>([]);
  checklistLeft = this.fb.array<ReturnType<FormBuilder['control']>>([]);
  checklistRight = this.fb.array<ReturnType<FormBuilder['control']>>([]);
  highlights = this.fb.array<ReturnType<FormBuilder['control']>>([]);
  galleryImages = this.fb.array<ReturnType<FormBuilder['group']>>([]);

  // Itinerary
  itinerary_title = '';
  itineraryDays = this.fb.array<AbstractControl>([]);
  newActivityInputs: string[] = [];

  // Temp inputs for adding items
  newParagraph = ''; newAdditional = ''; newLeft = ''; newRight = ''; newHighlight = '';
  newGalleryImg = ''; newGalleryAlt = '';

  ngOnInit() {
    if (this.tourId) this.load();
  }

  load() {
    this.loading = true;
    this.svc.getDetails(this.tourId).subscribe({
      next: (res) => {
        this.loading = false;
        if (!res.data) return; // no existing detail doc — blank form
        const d = res.data;
        const dd = d.destinationDetails || {};
        const mc = dd.mainContent || {};
        const bi = mc.basicInformation || {};
        const bq = mc.blockquote || {};
        const st = mc.sustainableTraveler || {};
        const hl = mc.highlights || {};
        const bc = dd.breadcrumb || {};

        this.form.patchValue({
          breadcrumb_bgSrc: bc.bgSrc || '',
          breadcrumb_title: bc.title || '',
          breadcrumb_currentPage: bc.currentPage || '',
          mc_imageSrc: mc.imageSrc || '',
          mc_innerImageSrc: mc.innerImageSrc || '',
          mc_tag: mc.tag || '',
          mc_tagLink: mc.tagLink || '',
          mc_rating: mc.rating || '',
          mc_title: mc.title || '',
          bi_title: bi.title || '',
          bi_paragraph: bi.paragraph || '',
          bq_text: bq.text || '',
          bq_cite: bq.cite || '',
          st_title: st.title || '',
          st_paragraph: st.paragraph || '',
          hl_title: hl.title || '',
        });

        (mc.paragraphs || []).forEach((v: string) => this.paragraphs.push(this.fb.control(v)));
        (mc.additionalParagraphs || []).forEach((v: string) => this.additionalParagraphs.push(this.fb.control(v)));
        (bi.checklistLeft || []).forEach((v: string) => this.checklistLeft.push(this.fb.control(v)));
        (bi.checklistRight || []).forEach((v: string) => this.checklistRight.push(this.fb.control(v)));
        (hl.listItems || []).forEach((v: string) => this.highlights.push(this.fb.control(v)));
        ((dd.gallery || {}).images || []).forEach((img: any) =>
          this.galleryImages.push(this.fb.group({ src: [img.src || ''], alt: [img.alt || ''] }))
        );

        const itin = d.itinerary || {};
        this.itinerary_title = itin.title || '';
        (itin.days || []).forEach((day: any) => {
          const activitiesArray = this.fb.array<AbstractControl>(
            (day.activities || []).map((a: string) => this.fb.control(a))
          );
          this.itineraryDays.push(this.fb.group({
            dayNumber: [day.dayNumber || 0],
            title: [day.title || ''],
            summary: [day.summary || ''],
            activities: activitiesArray,
            meals: [day.meals || ''],
            overnight: [day.overnight || ''],
          }));
          this.newActivityInputs.push('');
        });
      },
      error: () => { this.error = 'Failed to load details.'; this.loading = false; },
    });
  }

  // Helpers for array fields
  addStr(arr: FormArray, val: string, reset: () => void) {
    if (!val.trim()) return;
    arr.push(this.fb.control(val.trim()));
    reset();
  }
  removeStr(arr: FormArray, i: number) { arr.removeAt(i); }

  addParagraph()   { this.addStr(this.paragraphs, this.newParagraph, () => { this.newParagraph = ''; }); }
  addAdditional()  { this.addStr(this.additionalParagraphs, this.newAdditional, () => { this.newAdditional = ''; }); }
  addLeft()        { this.addStr(this.checklistLeft, this.newLeft, () => { this.newLeft = ''; }); }
  addRight()       { this.addStr(this.checklistRight, this.newRight, () => { this.newRight = ''; }); }
  addHighlight()   { this.addStr(this.highlights, this.newHighlight, () => { this.newHighlight = ''; }); }

  addGalleryImage() {
    if (!this.newGalleryImg.trim()) return;
    this.galleryImages.push(this.fb.group({ src: [this.newGalleryImg.trim()], alt: [this.newGalleryAlt.trim()] }));
    this.newGalleryImg = ''; this.newGalleryAlt = '';
  }
  removeGallery(i: number) { this.galleryImages.removeAt(i); }

  // ── Itinerary helpers ──
  getDayControl(dayIndex: number, field: string): FormControl {
    return (this.itineraryDays.at(dayIndex) as FormGroup).get(field) as FormControl;
  }
  getDayActivities(dayIndex: number): FormArray {
    return (this.itineraryDays.at(dayIndex) as FormGroup).get('activities') as FormArray;
  }
  addDay() {
    const dayNum = this.itineraryDays.length + 1;
    this.itineraryDays.push(this.fb.group({
      dayNumber: [dayNum],
      title: [''],
      summary: [''],
      activities: this.fb.array<AbstractControl>([]),
      meals: [''],
      overnight: [''],
    }));
    this.newActivityInputs.push('');
  }
  removeDay(i: number) {
    this.itineraryDays.removeAt(i);
    this.newActivityInputs.splice(i, 1);
    this.itineraryDays.controls.forEach((ctrl, idx) => {
      (ctrl as FormGroup).patchValue({ dayNumber: idx + 1 });
    });
  }
  addActivity(dayIndex: number) {
    const val = (this.newActivityInputs[dayIndex] || '').trim();
    if (!val) return;
    this.getDayActivities(dayIndex).push(this.fb.control(val));
    this.newActivityInputs[dayIndex] = '';
  }
  removeActivity(dayIndex: number, actIndex: number) {
    this.getDayActivities(dayIndex).removeAt(actIndex);
  }

  save() {
    this.saving = true; this.error = ''; this.success = '';
    const v = this.form.value;
    const payload = {
      d_id: this.tourId,
      destinationDetails: {
        breadcrumb: {
          bgSrc: v.breadcrumb_bgSrc,
          title: v.breadcrumb_title,
          homeLink: '/',
          currentPage: v.breadcrumb_currentPage,
        },
        mainContent: {
          imageSrc: v.mc_imageSrc,
          innerImageSrc: v.mc_innerImageSrc,
          tag: v.mc_tag,
          tagLink: v.mc_tagLink,
          rating: v.mc_rating,
          title: v.mc_title,
          paragraphs: this.paragraphs.value,
          additionalParagraphs: this.additionalParagraphs.value,
          basicInformation: {
            title: v.bi_title,
            paragraph: v.bi_paragraph,
            checklistLeft: this.checklistLeft.value,
            checklistRight: this.checklistRight.value,
          },
          blockquote: { text: v.bq_text, cite: v.bq_cite },
          sustainableTraveler: { title: v.st_title, paragraph: v.st_paragraph },
          highlights: { title: v.hl_title, listItems: this.highlights.value },
        },
        gallery: { title: 'Gallery', images: this.galleryImages.value },
        reviews: { title: 'Reviews', comments: [] },
        commentForm: {},
        sidebar: {},
      },
      itinerary: {
        title: this.itinerary_title,
        days: this.itineraryDays.controls.map((ctrl, i) => ({
          dayNumber: (ctrl as FormGroup).value.dayNumber,
          title: (ctrl as FormGroup).value.title,
          summary: (ctrl as FormGroup).value.summary,
          activities: this.getDayActivities(i).value,
          meals: (ctrl as FormGroup).value.meals,
          overnight: (ctrl as FormGroup).value.overnight,
        })),
      },
    };

    this.svc.saveDetails(this.tourId, payload).subscribe({
      next: () => { this.success = 'Package details saved successfully!'; this.saving = false; },
      error: (e) => { this.error = e?.error?.message || 'Save failed.'; this.saving = false; },
    });
  }
}
