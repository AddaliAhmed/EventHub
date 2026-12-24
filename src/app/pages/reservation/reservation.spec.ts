import { FormControl, Validators } from '@angular/forms';
import { TestBed } from '@angular/core/testing';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';
import { EvenementsService } from '../../services/evenements';
import { ReservationsService } from '../../services/reservations';
import { SessionService } from '../../services/session';

describe('réservation et validateurs', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('requires a full name with at least two words', () => {
    const nom = new FormControl('', { nonNullable: true, validators: [Validators.required, nomComplet()] });

    expect(nom.invalid).toBe(true);
    nom.setValue('Étudiant');
    expect(nom.hasError('nomComplet')).toBe(true);
    nom.setValue('Étudiant ISET');
    expect(nom.valid).toBe(true);
  });

  it('validates an exactly eight-digit phone number', () => {
    const telephone = new FormControl('', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]);

    expect(telephone.hasError('required')).toBe(true);
    telephone.setValue('1234567');
    expect(telephone.hasError('pattern')).toBe(true);
    telephone.setValue('12345678');
    expect(telephone.valid).toBe(true);
  });

  it('requires between one and four places and respects remaining availability', () => {
    const places = new FormControl(1, [Validators.required, Validators.min(1), Validators.max(4), placesDisponibles(2)]);

    places.setValue(0);
    expect(places.hasError('min')).toBe(true);
    places.setValue(5);
    expect(places.hasError('max')).toBe(true);
    places.setValue(3);
    expect(places.hasError('placesDisponibles')).toBe(true);
    places.setValue(2);
    expect(places.valid).toBe(true);
  });

  it('requires explicit acceptance of club rules', () => {
    const accepte = new FormControl(false, Validators.requiredTrue);

    expect(accepte.invalid).toBe(true);
    accepte.setValue(true);
    expect(accepte.valid).toBe(true);
  });

  it('blocks full, excessive, duplicate, and past-event reservations while accepting valid ones', () => {
    const evenements = TestBed.inject(EvenementsService);
    const reservations = TestBed.inject(ReservationsService);
    const session = TestBed.inject(SessionService);
    session.connecter('etudiant@iset.tn', 'etudiant123');
    const email = session.utilisateurConnecte()!.email;
    const demande = (evenementId: number, nbPlaces: number) => ({
      evenementId,
      email,
      nbPlaces,
      telephone: '12345678',
    });

    expect(reservations.creer(demande(2, 1))).toBeNull();
    expect(reservations.creer(demande(3, 2))).toBeNull();
    expect(reservations.creer(demande(3, 1))).not.toBeNull();
    expect(evenements.obtenirParId(3)?.placesReservees).toBe(32);
    expect(reservations.creer(demande(3, 1))).toBeNull();

    expect(reservations.creer(demande(1, 2))).not.toBeNull();
    expect(evenements.obtenirParId(1)?.placesReservees).toBe(20);
    expect(reservations.creer(demande(8, 1))).toBeNull();
  });
});
