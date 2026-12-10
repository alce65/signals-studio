import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '1',
    pathMatch: 'full',
  },
  {
    path: '1',
    loadComponent: () => import('./components/tabs/tabs').then((m) => m.Tabs),
  },
  {
    path: '2',
    loadComponent: () => import('./components/tabs-accessible/tabs-accessible').then((m) => m.TabsAccessible),
  },
  {
    path: '3',
    loadComponent: () => import('./components/tabs-aria/tabs-aria').then((m) => m.TabsAria),
  },
];
