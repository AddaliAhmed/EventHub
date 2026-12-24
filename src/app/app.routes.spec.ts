import { TestBed } from '@angular/core/testing';
import { Router, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { Liste } from './pages/liste/liste';
import { DetailsEvenement } from './pages/details-evenement/details-evenement';
import { ReservationPage } from './pages/reservation/reservation';
import { MesReservations } from './pages/mes-reservations/mes-reservations';
import { NouvelEvenement } from './pages/nouvel-evenement/nouvel-evenement';
import { Connexion } from './pages/connexion/connexion';
import { NonTrouve } from './pages/non-trouve/non-trouve';

describe('EventHub routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding())],
    });
  });

  it('redirects the root and resolves each page from its URL', async () => {
    const harness = await RouterTestingHarness.create();
    const router = TestBed.inject(Router);

    expect(await harness.navigateByUrl('/', Liste)).toBeInstanceOf(Liste);
    expect(router.url).toBe('/evenements');
    expect(await harness.navigateByUrl('/evenements', Liste)).toBeInstanceOf(Liste);

    const details = await harness.navigateByUrl('/evenements/42', DetailsEvenement);
    expect(details.id()).toBe('42');

    const reservation = await harness.navigateByUrl('/evenements/42/reserver', ReservationPage);
    expect(reservation.id()).toBe('42');

    expect(await harness.navigateByUrl('/mes-reservations', MesReservations)).toBeInstanceOf(MesReservations);
    expect(await harness.navigateByUrl('/organisateur/nouveau', NouvelEvenement)).toBeInstanceOf(NouvelEvenement);
    expect(await harness.navigateByUrl('/connexion', Connexion)).toBeInstanceOf(Connexion);
    expect(await harness.navigateByUrl('/adresse-inconnue', NonTrouve)).toBeInstanceOf(NonTrouve);
  });
});
