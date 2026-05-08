import { Component, OnInit } from '@angular/core';
import { NgIf, NgFor, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EnquiriesService } from '../../../core/services/enquiries.service';
import type { TourEnquiry, ContactEnquiry } from '../../../core/models/cms.models';

type TabType = 'tour' | 'contact';

@Component({
  selector: 'app-enquiries-list',
  standalone: true,
  imports: [NgIf, NgFor, DatePipe, FormsModule],
  templateUrl: './enquiries-list.component.html',
})
export class EnquiriesListComponent implements OnInit {
  activeTab: TabType = 'tour';

  // Tour enquiries
  tourEnquiries: TourEnquiry[] = [];
  tourLoading = true;
  tourError = '';
  tourSearch = '';
  tourPage = 1;
  tourTotalPages = 1;
  tourTotal = 0;

  // Contact enquiries
  contactEnquiries: ContactEnquiry[] = [];
  contactLoading = true;
  contactError = '';
  contactSearch = '';
  contactPage = 1;
  contactTotalPages = 1;
  contactTotal = 0;

  expandedMessage: string | null = null;

  constructor(private svc: EnquiriesService) {}

  ngOnInit() {
    this.loadTour();
    this.loadContact();
  }

  switchTab(tab: TabType) {
    this.activeTab = tab;
  }

  loadTour() {
    this.tourLoading = true;
    this.tourError = '';
    this.svc.listTourEnquiries({ page: this.tourPage, limit: 20, search: this.tourSearch }).subscribe({
      next: (res) => {
        this.tourEnquiries = res.data;
        this.tourTotalPages = res.pagination.pages;
        this.tourTotal = res.pagination.total;
        this.tourLoading = false;
      },
      error: () => { this.tourError = 'Failed to load tour enquiries.'; this.tourLoading = false; },
    });
  }

  loadContact() {
    this.contactLoading = true;
    this.contactError = '';
    this.svc.listContactEnquiries({ page: this.contactPage, limit: 20, search: this.contactSearch }).subscribe({
      next: (res) => {
        this.contactEnquiries = res.data;
        this.contactTotalPages = res.pagination.pages;
        this.contactTotal = res.pagination.total;
        this.contactLoading = false;
      },
      error: () => { this.contactError = 'Failed to load contact enquiries.'; this.contactLoading = false; },
    });
  }

  onTourSearch() { this.tourPage = 1; this.loadTour(); }
  onContactSearch() { this.contactPage = 1; this.loadContact(); }

  deleteTour(id: string) {
    if (!confirm('Delete this enquiry? This cannot be undone.')) return;
    this.svc.deleteTourEnquiry(id).subscribe({ next: () => this.loadTour(), error: () => alert('Delete failed.') });
  }

  deleteContact(id: string) {
    if (!confirm('Delete this enquiry? This cannot be undone.')) return;
    this.svc.deleteContactEnquiry(id).subscribe({ next: () => this.loadContact(), error: () => alert('Delete failed.') });
  }

  toggleMessage(id: string) {
    this.expandedMessage = this.expandedMessage === id ? null : id;
  }
}
