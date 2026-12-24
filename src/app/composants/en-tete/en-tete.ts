import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { ReservationsService } from '../../services/reservations';
import { SessionService } from '../../services/session';

@Component({
  selector: 'app-en-tete',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  styleUrl: './en-tete.css',
  templateUrl: './en-tete.html',
})
export class EnTete {
  protected readonly session = inject(SessionService);
  private readonly reservations = inject(ReservationsService);
  private readonly router = inject(Router);
  protected readonly nombreReservations = computed(() => {
    const utilisateur = this.session.utilisateurConnecte();
    return utilisateur ? this.reservations.compterPourUtilisateur(utilisateur.email) : 0;
  });

  protected async deconnecter(): Promise<void> {
    this.session.deconnecter();
    await this.router.navigateByUrl('/evenements');
  }
}
