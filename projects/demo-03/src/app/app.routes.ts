import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/poke-list/poke-list').then((c) => c.PokeList),
  },
  {
    path: ':pokeId/:name',
    loadComponent: () =>
      import('./components/poke-details/poke-details').then((c) => c.PokeDetails),
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];
