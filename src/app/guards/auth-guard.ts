import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SessionService } from '../services/session';

export const authGuard: CanActivateFn = (_route, state) => {
  const session = inject(SessionService);
  const router = inject(Router);

  return session.estConnecte()
    ? true
    : router.createUrlTree(['/connexion'], { queryParams: { retour: state.url } });
};
