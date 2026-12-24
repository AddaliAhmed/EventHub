import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EvenementsService } from '../../services/evenements';
import { ReservationsService } from '../../services/reservations';
import { SessionService } from '../../services/session';

@Component({
  selector: 'app-mes-reservations',
  standalone: true,
  imports: [DatePipe, RouterLink],
  styleUrl: './mes-reservations.css',
  templateUrl: './mes-reservations.html',
})
export class MesReservations {
  private readonly session = inject(SessionService);
  private readonly reservationsService = inject(ReservationsService);
  private readonly evenementsService = inject(EvenementsService);

  protected readonly reservations = computed(() => {
    const utilisateur = this.session.utilisateurConnecte();
    if (!utilisateur) {
      return [];
    }

    return this.reservationsService.obtenirPourUtilisateur(utilisateur.email).map((reservation) => ({
      reservation,
      evenement: this.evenementsService.obtenirParId(reservation.evenementId),
    }));
  });

  protected annuler(id: number): void {
    this.reservationsService.annuler(id);
  }
}
