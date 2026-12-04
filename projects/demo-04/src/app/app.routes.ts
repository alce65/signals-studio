import { Routes } from '@angular/router';
import { Case01 } from './components/case-01/case-01';
import { Case02 } from './components/case-02/case-02';
import { Case03 } from './components/case-03/case-03';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '3',
    pathMatch: 'full',
  },

  {
    path: '1',
    component: Case01,
  },
  {
    path: '2',
    component: Case02,
  },
  {
    path: '3',
    component: Case03,
  },
];
