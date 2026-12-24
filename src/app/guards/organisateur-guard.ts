import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SessionService } from '../services/session';

export const organisateurGuard: CanActivateFn = (_route, state) => {
  const session = inject(SessionService);
  const router = inject(Router);

  if (!session.estConnecte()) {
    return router.createUrlTree(['/connexion'], { queryParams: { retour: state.url } });
  }

  return session.obtenirRole() === 'organisateur' ? true : router.parseUrl('/evenements');
};
