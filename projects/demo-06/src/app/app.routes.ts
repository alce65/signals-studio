import { Routes } from '@angular/router';
import { MenuOption } from './types/menu.option';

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

export const menuOptions: MenuOption[] = [
  { path: '1', label: 'Tabs' },
  { path: '2', label: 'Tabs Accessible' },
  { path: '3', label: 'Tabs Aria' },
];