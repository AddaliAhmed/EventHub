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
import { SessionService } from './services/session';

describe('EventHub routes and guards', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding())],
    });
  });

  it('resolves public pages and redirects the root and unknown paths', async () => {
    const harness = await RouterTestingHarness.create();
    const router = TestBed.inject(Router);

    expect(await harness.navigateByUrl('/', Liste)).toBeInstanceOf(Liste);
    expect(router.url).toBe('/evenements');
    expect(await harness.navigateByUrl('/evenements', Liste)).toBeInstanceOf(Liste);

    const details = await harness.navigateByUrl('/evenements/42', DetailsEvenement);
    expect(details.id()).toBe('42');
    expect(await harness.navigateByUrl('/connexion', Connexion)).toBeInstanceOf(Connexion);
    expect(await harness.navigateByUrl('/adresse-inconnue', NonTrouve)).toBeInstanceOf(NonTrouve);
  });

  it('preserves a protected return URL and completes login to that URL', async () => {
    const harness = await RouterTestingHarness.create();
    const router = TestBed.inject(Router);

    const connexion = await harness.navigateByUrl('/evenements/42/reserver', Connexion);
    expect(router.url).toBe('/connexion?retour=%2Fevenements%2F42%2Freserver');

    connexion.formulaire.setValue({ email: 'etudiant@iset.tn', motDePasse: 'etudiant123' });
    await connexion.soumettre();

    expect(router.url).toBe('/evenements/42/reserver');
    expect(harness.routeDebugElement?.componentInstance).toBeInstanceOf(ReservationPage);
  });

  it('allows authenticated users to see their reservations and blocks students from organizer pages', async () => {
    const harness = await RouterTestingHarness.create();
    const session = TestBed.inject(SessionService);
    const router = TestBed.inject(Router);

    expect(await harness.navigateByUrl('/mes-reservations', Connexion)).toBeInstanceOf(Connexion);
    expect(router.url).toContain('/connexion?retour=%2Fmes-reservations');

    session.connecter('etudiant@iset.tn', 'etudiant123');
    expect(await harness.navigateByUrl('/mes-reservations', MesReservations)).toBeInstanceOf(MesReservations);
    expect(await harness.navigateByUrl('/organisateur/nouveau', Liste)).toBeInstanceOf(Liste);
    expect(router.url).toBe('/evenements');

    session.deconnecter();
    expect(await harness.navigateByUrl('/organisateur/nouveau', Connexion)).toBeInstanceOf(Connexion);
    expect(router.url).toContain('/connexion?retour=%2Forganisateur%2Fnouveau');
  });

  it('allows the organizer account to open the organizer page', async () => {
    const harness = await RouterTestingHarness.create();
    const session = TestBed.inject(SessionService);

    session.connecter('club@iset.tn', 'club123');
    expect(await harness.navigateByUrl('/organisateur/nouveau', NouvelEvenement)).toBeInstanceOf(NouvelEvenement);
  });
});
