import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', loadComponent: () => import('../components/home/home').then(m => m.Home) },
  { path: 'about', loadComponent: () => import('../components/about/about').then(m => m.About) },
  { path: 'services', loadComponent: () => import('../components/services/services').then(m => m.Services) },
  { path: 'projects', loadComponent: () => import('../components/projects/projects').then(m => m.Projects) },
  { path: 'blog', loadComponent: () => import('../components/blog/blog').then(m => m.Blog) },
  { path: 'contact', loadComponent: () => import('../components/contact/contact').then(m => m.Contact) },
  { path: '**', redirectTo: 'home' }
];
