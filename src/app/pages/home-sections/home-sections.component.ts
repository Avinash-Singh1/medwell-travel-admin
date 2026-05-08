import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HomeCategoriesService } from '../../core/services/home-categories.service';
import { HomeDestinationsService } from '../../core/services/home-destinations.service';
import { HomeCitiesService } from '../../core/services/home-cities.service';
import { ImgUrlPipe } from '../../core/pipes/img-url.pipe';
import type { HomeCategory, HomeDestination, HomeCity } from '../../core/models/cms.models';

type Tab = 'categories' | 'destinations' | 'cities';

@Component({
  selector: 'app-home-sections',
  standalone: true,
  imports: [RouterLink, NgIf, NgFor, FormsModule, ImgUrlPipe],
  templateUrl: './home-sections.component.html',
})
export class HomeSectionsComponent implements OnInit {
  activeTab: Tab = 'categories';
  tabs: { id: Tab; label: string }[] = [
    { id: 'categories', label: 'Tour Categories' },
    { id: 'destinations', label: 'Popular Destinations' },
    { id: 'cities', label: 'State-wise Cities' },
  ];

  categories: HomeCategory[] = [];
  catLoading = true; catError = '';

  destinations: HomeDestination[] = [];
  destLoading = true; destError = '';

  cities: HomeCity[] = [];
  cityLoading = true; cityError = '';

  constructor(
    private catSvc: HomeCategoriesService,
    private destSvc: HomeDestinationsService,
    private citySvc: HomeCitiesService,
  ) {}

  ngOnInit() {
    this.loadCategories();
    this.loadDestinations();
    this.loadCities();
  }

  loadCategories() {
    this.catLoading = true;
    this.catSvc.list().subscribe({
      next: (r) => { this.categories = r.data; this.catLoading = false; },
      error: () => { this.catError = 'Failed to load.'; this.catLoading = false; },
    });
  }

  loadDestinations() {
    this.destLoading = true;
    this.destSvc.list().subscribe({
      next: (r) => { this.destinations = r.data; this.destLoading = false; },
      error: () => { this.destError = 'Failed to load.'; this.destLoading = false; },
    });
  }

  loadCities() {
    this.cityLoading = true;
    this.citySvc.list().subscribe({
      next: (r) => { this.cities = r.data; this.cityLoading = false; },
      error: () => { this.cityError = 'Failed to load.'; this.cityLoading = false; },
    });
  }

  deleteCategory(id: string, title: string) {
    if (!confirm(`Delete "${title}"?`)) return;
    this.catSvc.delete(id).subscribe({ next: () => this.loadCategories(), error: () => alert('Delete failed.') });
  }

  deleteDestination(id: string, title: string) {
    if (!confirm(`Delete "${title}"?`)) return;
    this.destSvc.delete(id).subscribe({ next: () => this.loadDestinations(), error: () => alert('Delete failed.') });
  }

  deleteCity(id: string, title: string) {
    if (!confirm(`Delete "${title}"?`)) return;
    this.citySvc.delete(id).subscribe({ next: () => this.loadCities(), error: () => alert('Delete failed.') });
  }
}
