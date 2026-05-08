import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('./layout/admin-layout/admin-layout.component').then(
        (m) => m.AdminLayoutComponent
      ),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/dashboard/dashboard.component').then(
            (m) => m.DashboardComponent
          ),
      },
      {
        path: 'tours',
        loadComponent: () =>
          import('./pages/tours/tours-list/tours-list.component').then(
            (m) => m.ToursListComponent
          ),
      },
      {
        path: 'tours/new',
        loadComponent: () =>
          import('./pages/tours/tour-form/tour-form.component').then(
            (m) => m.TourFormComponent
          ),
      },
      {
        path: 'tours/:id/edit',
        loadComponent: () =>
          import('./pages/tours/tour-form/tour-form.component').then(
            (m) => m.TourFormComponent
          ),
      },
      {
        path: 'activities',
        loadComponent: () =>
          import('./pages/activities/activities-list/activities-list.component').then(
            (m) => m.ActivitiesListComponent
          ),
      },
      {
        path: 'activities/new',
        loadComponent: () =>
          import('./pages/activities/activity-form/activity-form.component').then(
            (m) => m.ActivityFormComponent
          ),
      },
      {
        path: 'activities/:id/edit',
        loadComponent: () =>
          import('./pages/activities/activity-form/activity-form.component').then(
            (m) => m.ActivityFormComponent
          ),
      },
      {
        path: 'services',
        loadComponent: () =>
          import('./pages/services/services-list/services-list.component').then(
            (m) => m.ServicesListComponent
          ),
      },
      {
        path: 'services/new',
        loadComponent: () =>
          import('./pages/services/service-form/service-form.component').then(
            (m) => m.ServiceFormComponent
          ),
      },
      {
        path: 'services/:id/edit',
        loadComponent: () =>
          import('./pages/services/service-form/service-form.component').then(
            (m) => m.ServiceFormComponent
          ),
      },
      {
        path: 'banners',
        loadComponent: () =>
          import('./pages/banners/banners-list/banners-list.component').then(
            (m) => m.BannersListComponent
          ),
      },
      {
        path: 'banners/new',
        loadComponent: () =>
          import('./pages/banners/banner-form/banner-form.component').then(
            (m) => m.BannerFormComponent
          ),
      },
      {
        path: 'banners/:id/edit',
        loadComponent: () =>
          import('./pages/banners/banner-form/banner-form.component').then(
            (m) => m.BannerFormComponent
          ),
      },
      {
        path: 'media',
        loadComponent: () =>
          import('./pages/media/media.component').then(
            (m) => m.MediaComponent
          ),
      },
      {
        path: 'enquiries',
        loadComponent: () =>
          import('./pages/enquiries/enquiries-list/enquiries-list.component').then(
            (m) => m.EnquiriesListComponent
          ),
      },
      {
        path: 'home-sections',
        loadComponent: () =>
          import('./pages/home-sections/home-sections.component').then(
            (m) => m.HomeSectionsComponent
          ),
      },
      {
        path: 'home-sections/categories/new',
        loadComponent: () =>
          import('./pages/home-sections/home-category-form/home-category-form.component').then(
            (m) => m.HomeCategoryFormComponent
          ),
      },
      {
        path: 'home-sections/categories/:id/edit',
        loadComponent: () =>
          import('./pages/home-sections/home-category-form/home-category-form.component').then(
            (m) => m.HomeCategoryFormComponent
          ),
      },
      {
        path: 'home-sections/destinations/new',
        loadComponent: () =>
          import('./pages/home-sections/home-destination-form/home-destination-form.component').then(
            (m) => m.HomeDestinationFormComponent
          ),
      },
      {
        path: 'home-sections/destinations/:id/edit',
        loadComponent: () =>
          import('./pages/home-sections/home-destination-form/home-destination-form.component').then(
            (m) => m.HomeDestinationFormComponent
          ),
      },
      {
        path: 'home-sections/cities/new',
        loadComponent: () =>
          import('./pages/home-sections/home-city-form/home-city-form.component').then(
            (m) => m.HomeCityFormComponent
          ),
      },
      {
        path: 'home-sections/cities/:id/edit',
        loadComponent: () =>
          import('./pages/home-sections/home-city-form/home-city-form.component').then(
            (m) => m.HomeCityFormComponent
          ),
      },
    ],
  },
  { path: '', redirectTo: '/admin/dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: '/admin/dashboard' },
];
