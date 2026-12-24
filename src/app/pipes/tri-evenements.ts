import { Pipe, type PipeTransform } from '@angular/core';
import type { Evenement } from '../modeles/evenement';

export type TriEvenements = 'date-asc' | 'date-desc' | 'places';

@Pipe({ name: 'triEvenements', standalone: true, pure: true })
export class TriEvenementsPipe implements PipeTransform {
  transform(evenements: readonly Evenement[], tri: TriEvenements): Evenement[] {
    return [...evenements].sort((a, b) => {
      if (tri === 'date-desc') {
        return b.date.getTime() - a.date.getTime();
      }
      if (tri === 'places') {
        return this.placesDisponibles(b) - this.placesDisponibles(a);
      }
      return a.date.getTime() - b.date.getTime();
    });
  }

  private placesDisponibles(evenement: Evenement): number {
    return evenement.capacite - evenement.placesReservees;
  }
}
