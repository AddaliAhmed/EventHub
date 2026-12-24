import { Injectable, inject, signal } from '@angular/core';
import type { Reservation } from '../modeles/reservation';
import { EvenementsService } from './evenements';

@Injectable({ providedIn: 'root' })
export class ReservationsService {
  private readonly evenementsService = inject(EvenementsService);
  private readonly etat = signal<Reservation[]>([]);
  readonly reservations = this.etat.asReadonly();

  obtenirPourUtilisateur(email: string): Reservation[] {
    return this.etat().filter((reservation) => reservation.email === email);
  }

  aDejaReserve(email: string, evenementId: number): boolean {
    return this.etat().some(
      (reservation) => reservation.email === email && reservation.evenementId === evenementId,
    );
  }

  creer(reservation: Omit<Reservation, 'id' | 'dateReservation'>): Reservation | null {
    const evenement = this.evenementsService.obtenirParId(reservation.evenementId);
    if (
      !evenement ||
      evenement.date.getTime() < Date.now() ||
      this.aDejaReserve(reservation.email, reservation.evenementId) ||
      !Number.isInteger(reservation.nbPlaces) ||
      reservation.nbPlaces <= 0 ||
      evenement.placesReservees + reservation.nbPlaces > evenement.capacite
    ) {
      return null;
    }

    const nouvelleReservation: Reservation = {
      ...reservation,
      id: this.prochainId(),
      dateReservation: new Date(),
    };
    const placesMisesAJour = this.evenementsService.mettreAJourPlacesReservees(
      evenement.id,
      evenement.placesReservees + nouvelleReservation.nbPlaces,
    );

    if (!placesMisesAJour) {
      return null;
    }

    this.etat.update((reservations) => [...reservations, nouvelleReservation]);
    return nouvelleReservation;
  }

  annuler(id: number): boolean {
    const reservation = this.etat().find((element) => element.id === id);
    if (!reservation) {
      return false;
    }

    const evenement = this.evenementsService.obtenirParId(reservation.evenementId);
    if (
      evenement &&
      !this.evenementsService.mettreAJourPlacesReservees(
        evenement.id,
        evenement.placesReservees - reservation.nbPlaces,
      )
    ) {
      return false;
    }

    this.etat.update((reservations) => reservations.filter((element) => element.id !== id));
    return true;
  }

  compterPourUtilisateur(email: string): number {
    return this.obtenirPourUtilisateur(email).length;
  }

  private prochainId(): number {
    return this.etat().reduce((maximum, reservation) => Math.max(maximum, reservation.id), 0) + 1;
  }
}
