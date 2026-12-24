import { Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import type { Reservation } from '../../modeles/reservation';
import { EvenementsService } from '../../services/evenements';
import { ReservationsService } from '../../services/reservations';
import { SessionService } from '../../services/session';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';

@Component({
  selector: 'app-reservation-page',
  standalone: true,
  imports: [ReactiveFormsModule, DatePipe, RouterLink],
  styleUrl: './reservation.css',
  templateUrl: './reservation.html',
})
export class ReservationPage implements OnInit {
  readonly id = input.required<string>();
  private readonly evenementsService = inject(EvenementsService);
  private readonly reservationsService = inject(ReservationsService);
  private readonly session = inject(SessionService);

  readonly evenement = computed(() => {
    const id = Number(this.id());
    return Number.isInteger(id) ? this.evenementsService.obtenirParId(id) : undefined;
  });
  readonly placesRestantes = computed(() => {
    const evenement = this.evenement();
    return evenement ? evenement.capacite - evenement.placesReservees : 0;
  });
  readonly estPasse = computed(() => {
    const evenement = this.evenement();
    return Boolean(evenement && evenement.date.getTime() < Date.now());
  });
  readonly dejaInscrit = computed(() => {
    const utilisateur = this.session.utilisateurConnecte();
    const evenement = this.evenement();
    return Boolean(
      utilisateur && evenement && this.reservationsService.aDejaReserve(utilisateur.email, evenement.id),
    );
  });
  readonly confirmation = signal(false);
  protected erreurReservation = false;

  readonly formulaire = new FormGroup({
    nom: new FormControl(this.session.utilisateurConnecte()?.nom ?? '', {
      nonNullable: true,
      validators: [Validators.required, nomComplet()],
    }),
    telephone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^[0-9]{8}$/)],
    }),
    nbPlaces: new FormControl(1, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1), Validators.max(4)],
    }),
    reglesAcceptees: new FormControl(false, {
      nonNullable: true,
      validators: [Validators.requiredTrue],
    }),
  });

  ngOnInit(): void {
    this.mettreAJourValidateurPlaces();
  }

  async soumettre(): Promise<void> {
    this.erreurReservation = false;
    const evenement = this.evenement();
    const utilisateur = this.session.utilisateurConnecte();

    if (!evenement || !utilisateur || this.evenementIndisponible() || this.dejaInscrit()) {
      return;
    }

    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const { nbPlaces, telephone } = this.formulaire.getRawValue();
    const reservation: Omit<Reservation, 'id' | 'dateReservation'> = {
      evenementId: evenement.id,
      email: utilisateur.email,
      nbPlaces,
      telephone,
    };

    if (!this.reservationsService.creer(reservation)) {
      this.erreurReservation = true;
      return;
    }

    this.confirmation.set(true);
  }

  evenementIndisponible(): boolean {
    const evenement = this.evenement();
    return !evenement || evenement.placesReservees >= evenement.capacite || evenement.date.getTime() < Date.now();
  }

  private mettreAJourValidateurPlaces(): void {
    const places = this.formulaire.controls.nbPlaces;
    places.addValidators(placesDisponibles(this.placesRestantes()));
    places.updateValueAndValidity();
  }
}
