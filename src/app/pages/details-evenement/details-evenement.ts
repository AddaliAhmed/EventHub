import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EtatPlacesPipe } from '../../pipes/etat-places';
import { EvenementsService } from '../../services/evenements';
import { ReservationsService } from '../../services/reservations';
import { SessionService } from '../../services/session';

@Component({
  selector: 'app-details-evenement',
  standalone: true,
  imports: [DatePipe, EtatPlacesPipe, RouterLink],
  styleUrl: './details-evenement.css',
  templateUrl: './details-evenement.html',
})
export class DetailsEvenement {
  readonly id = input.required<string>();
  private readonly evenementsService = inject(EvenementsService);
  private readonly reservationsService = inject(ReservationsService);
  private readonly session = inject(SessionService);

  readonly evenement = computed(() => {
    const id = Number(this.id());
    return Number.isInteger(id) ? this.evenementsService.obtenirParId(id) : undefined;
  });
  readonly dejaInscrit = computed(() => {
    const utilisateur = this.session.utilisateurConnecte();
    const evenement = this.evenement();
    return Boolean(
      utilisateur && evenement && this.reservationsService.aDejaReserve(utilisateur.email, evenement.id),
    );
  });
  readonly estDisponiblePourReservation = computed(() => {
    const evenement = this.evenement();
    return Boolean(
      evenement &&
        evenement.placesReservees < evenement.capacite &&
        evenement.date.getTime() >= Date.now(),
    );
  });
}
