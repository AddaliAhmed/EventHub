import { Injectable, signal } from '@angular/core';
import type { Evenement } from '../modeles/evenement';
import { evenements as donneesInitiales } from '../donnees/evenements';

@Injectable({ providedIn: 'root' })
export class EvenementsService {
  private readonly etat = signal<Evenement[]>([...donneesInitiales]);
  readonly evenements = this.etat.asReadonly();

  obtenirParId(id: number): Evenement | undefined {
    return this.etat().find((evenement) => evenement.id === id);
  }

  creer(evenement: Omit<Evenement, 'id'>): Evenement {
    const nouvelEvenement: Evenement = {
      ...evenement,
      id: this.prochainId(),
    };

    this.etat.update((evenements) => [...evenements, nouvelEvenement]);
    return nouvelEvenement;
  }

  modifier(evenementModifie: Evenement): boolean {
    if (!this.obtenirParId(evenementModifie.id)) {
      return false;
    }

    this.etat.update((evenements) =>
      evenements.map((evenement) =>
        evenement.id === evenementModifie.id ? { ...evenementModifie } : evenement,
      ),
    );
    return true;
  }

  mettreAJourPlacesReservees(id: number, placesReservees: number): boolean {
    const evenement = this.obtenirParId(id);
    if (!evenement || placesReservees < 0 || placesReservees > evenement.capacite) {
      return false;
    }

    this.etat.update((evenements) =>
      evenements.map((element) =>
        element.id === id ? { ...element, placesReservees } : element,
      ),
    );
    return true;
  }

  supprimer(id: number): boolean {
    if (!this.obtenirParId(id)) {
      return false;
    }

    this.etat.update((evenements) => evenements.filter((evenement) => evenement.id !== id));
    return true;
  }

  private prochainId(): number {
    return this.etat().reduce((maximum, evenement) => Math.max(maximum, evenement.id), 0) + 1;
  }
}
