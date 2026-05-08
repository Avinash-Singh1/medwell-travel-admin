import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BannersService } from '../../../core/services/banners.service';
import { ImgUrlPipe } from '../../../core/pipes/img-url.pipe';
import type { Banner } from '../../../core/models/cms.models';
import { environment } from '../../../../environments/environment';

const FRONTEND_BASE = environment.frontendUrl;

@Component({ selector: 'app-banners-list', standalone: true, imports: [RouterLink, NgIf, NgFor, FormsModule, ImgUrlPipe], templateUrl: './banners-list.component.html' })
export class BannersListComponent implements OnInit {
  banners: Banner[] = [];
  loading = true; saving = false; seeding = false;
  error = ''; success = ''; pageFilter = 'home';
  orderChanged = false;

  /** Default slides used by home.component.ts as fallback — shown as preview when DB is empty */
  readonly defaultSlides = [
    { title: 'Explore the Beauty of Himachal', subtitle: "Discover India's Wonders", price: '₹20,000 /- onwards', image: `${FRONTEND_BASE}/assets/img/hero/1.png`, ctaText: 'Explore Tours', ctaLink: '/destination', cta2Text: 'Book Rides', cta2Link: 'https://rides.mytruetrip.com', cta2IsExternal: true },
    { title: 'Discover the Magic of Leh Ladakh', subtitle: 'Your Journey, Our Priority', price: '₹25,000 /- onwards', image: `${FRONTEND_BASE}/assets/img/hero/2.png`, ctaText: 'Explore Tours', ctaLink: '/destination', cta2Text: 'Book Rides', cta2Link: 'https://rides.mytruetrip.com', cta2IsExternal: true },
    { title: 'Unveil the Charm of Meghalaya', subtitle: 'Comfort & Convenience on Every Trip', price: '₹18,000 /- onwards', image: `${FRONTEND_BASE}/assets/img/hero/3.png`, ctaText: 'Explore Tours', ctaLink: '/destination', cta2Text: 'Book Rides', cta2Link: 'https://rides.mytruetrip.com', cta2IsExternal: true },
    { title: 'Exclusive Thailand Holiday Packages', subtitle: 'Tropical Adventures Await', price: '₹40,000 /- onwards', image: `${FRONTEND_BASE}/assets/img/hero/hero_2_3.jpg`, ctaText: 'View Thailand Tours', ctaLink: '/destination', cta2Text: 'Book Now', cta2Link: 'https://rides.mytruetrip.com', cta2IsExternal: true },
    { title: 'Escape to Andaman & Nicobar Islands', subtitle: 'Island Bliss & Ocean Breezes', price: '₹35,000 /- onwards', image: `${FRONTEND_BASE}/assets/img/hero/4.1.jpeg`, ctaText: 'View Island Tours', ctaLink: '/destination', cta2Text: 'Book Your Trip', cta2Link: 'https://rides.mytruetrip.com', cta2IsExternal: true },
  ];

  get showDefaultPreview() {
    return !this.loading && this.banners.length === 0 && this.pageFilter === 'home';
  }

  constructor(private svc: BannersService) {}
  ngOnInit() { this.load(); }

  load() {
    this.loading = true; this.orderChanged = false;
    this.svc.list(this.pageFilter ? { page: this.pageFilter } : {}).subscribe({
      next: (r) => { this.banners = r.data; this.loading = false; },
      error: () => { this.error = 'Load failed.'; this.loading = false; },
    });
  }

  delete(id: string, title: string) {
    if (!confirm(`Delete "${title}"?`)) return;
    this.svc.delete(id).subscribe({ next: () => this.load() });
  }

  toggle(id: string) { this.svc.toggleActive(id).subscribe({ next: () => this.load() }); }

  moveUp(i: number) {
    if (i === 0) return;
    [this.banners[i - 1], this.banners[i]] = [this.banners[i], this.banners[i - 1]];
    this.reassignOrders();
  }

  moveDown(i: number) {
    if (i === this.banners.length - 1) return;
    [this.banners[i + 1], this.banners[i]] = [this.banners[i], this.banners[i + 1]];
    this.reassignOrders();
  }

  private reassignOrders() {
    this.banners.forEach((b, idx) => (b as any).order = idx + 1);
    this.orderChanged = true;
  }

  saveOrder() {
    this.saving = true; this.error = ''; this.success = '';
    const payload = this.banners.map((b, i) => ({ _id: b._id, order: i + 1 }));
    this.svc.reorder(payload).subscribe({
      next: () => { this.success = 'Order saved!'; this.saving = false; this.orderChanged = false; setTimeout(() => this.success = '', 3000); },
      error: () => { this.error = 'Failed to save order.'; this.saving = false; },
    });
  }

  importDefaults() {
    if (!confirm('This will add the 5 default home hero slides to the database so you can edit them. Continue?')) return;
    this.seeding = true; this.error = '';
    const creates = this.defaultSlides.map((s, i) =>
      this.svc.create({ ...s, page: 'home', isActive: true, order: i + 1 } as any)
    );
    let done = 0;
    creates.forEach(obs => obs.subscribe({
      next: () => { done++; if (done === creates.length) { this.seeding = false; this.success = 'Default slides imported! You can now edit them.'; this.load(); } },
      error: () => { this.seeding = false; this.error = 'Import failed — some slides may not have been created.'; },
    }));
  }
}

