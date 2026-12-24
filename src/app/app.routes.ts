import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { organisateurGuard } from './guards/organisateur-guard';
import { Liste } from './pages/liste/liste';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'evenements' },
  { path: 'evenements', component: Liste },
  {
    path: 'evenements/:id/reserver',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/reservation/reservation').then((module) => module.ReservationPage),
  },
  {
    path: 'evenements/:id',
    loadComponent: () => import('./pages/details-evenement/details-evenement').then((module) => module.DetailsEvenement),
  },
  {
    path: 'mes-reservations',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/mes-reservations/mes-reservations').then((module) => module.MesReservations),
  },
  {
    path: 'organisateur/nouveau',
    canActivate: [organisateurGuard],
    loadComponent: () => import('./pages/nouvel-evenement/nouvel-evenement').then((module) => module.NouvelEvenement),
  },
  {
    path: 'connexion',
    loadComponent: () => import('./pages/connexion/connexion').then((module) => module.Connexion),
  },
  {
    path: '**',
    loadComponent: () => import('./pages/non-trouve/non-trouve').then((module) => module.NonTrouve),
  },
];
