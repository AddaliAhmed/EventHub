import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { EnTete } from '../../composants/en-tete/en-tete';
import { EvenementsService } from '../../services/evenements';
import { ReservationsService } from '../../services/reservations';
import { SessionService } from '../../services/session';
import { MesReservations } from './mes-reservations';

describe('MesReservations', () => {
  let pageFixture: ComponentFixture<MesReservations>;
  let headerFixture: ComponentFixture<EnTete>;
  let evenements: EvenementsService;
  let reservations: ReservationsService;
  let session: SessionService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MesReservations, EnTete],
      providers: [provideRouter([])],
    }).compileComponents();

    evenements = TestBed.inject(EvenementsService);
    reservations = TestBed.inject(ReservationsService);
    session = TestBed.inject(SessionService);
    pageFixture = TestBed.createComponent(MesReservations);
    headerFixture = TestBed.createComponent(EnTete);
  });

  it('shows only the signed-in user reservations and synchronizes cancellation and header counts', () => {
    session.connecter('etudiant@iset.tn', 'etudiant123');
    const reservationEtudiant = reservations.creer({
      evenementId: 1,
      email: 'etudiant@iset.tn',
      nbPlaces: 2,
      telephone: '12345678',
    });
    session.connecter('club@iset.tn', 'club123');
    const reservationClub = reservations.creer({
      evenementId: 4,
      email: 'club@iset.tn',
      nbPlaces: 1,
      telephone: '87654321',
    });
    expect(reservationEtudiant).not.toBeNull();
    expect(reservationClub).not.toBeNull();

    session.connecter('etudiant@iset.tn', 'etudiant123');
    pageFixture.detectChanges();
    headerFixture.detectChanges();
    let contenu = (pageFixture.nativeElement as HTMLElement).textContent ?? '';
    expect(contenu).toContain('Initiation au développement web');
    expect(contenu).not.toContain('Visite du musée du Bardo');
    expect((headerFixture.nativeElement as HTMLElement).textContent).toContain('(1)');

    (pageFixture.nativeElement as HTMLElement).querySelector('button')?.click();
    pageFixture.detectChanges();
    headerFixture.detectChanges();
    expect(evenements.obtenirParId(1)?.placesReservees).toBe(18);
    expect(reservations.compterPourUtilisateur('etudiant@iset.tn')).toBe(0);
    expect((headerFixture.nativeElement as HTMLElement).textContent).toContain('(0)');
    expect((pageFixture.nativeElement as HTMLElement).textContent).toContain('Vous n’avez aucune réservation');

    session.connecter('club@iset.tn', 'club123');
    pageFixture.detectChanges();
    headerFixture.detectChanges();
    contenu = (pageFixture.nativeElement as HTMLElement).textContent ?? '';
    expect(contenu).toContain('Visite du musée du Bardo');
    expect(contenu).not.toContain('Initiation au développement web');
    expect((headerFixture.nativeElement as HTMLElement).textContent).toContain('(1)');

    (pageFixture.nativeElement as HTMLElement).querySelector('button')?.click();
    pageFixture.detectChanges();
    headerFixture.detectChanges();
    expect(evenements.obtenirParId(4)?.placesReservees).toBe(12);
    expect(reservations.compterPourUtilisateur('club@iset.tn')).toBe(0);
    expect((headerFixture.nativeElement as HTMLElement).textContent).toContain('(0)');
  });
});
