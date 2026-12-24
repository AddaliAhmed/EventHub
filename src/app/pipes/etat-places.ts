import { Pipe, type PipeTransform } from '@angular/core';
import type { Evenement } from '../modeles/evenement';

@Pipe({ name: 'etatPlaces', standalone: true, pure: true })
export class EtatPlacesPipe implements PipeTransform {
  transform(evenement: Evenement, seuil = 5): string {
    const placesDisponibles = Math.max(0, evenement.capacite - evenement.placesReservees);

    if (placesDisponibles === 0) {
      return 'Complet';
    }
    if (placesDisponibles === 1) {
      return 'Dernière place !';
    }
    if (placesDisponibles < seuil) {
      return `Plus que ${placesDisponibles} places`;
    }
    return `${placesDisponibles} places disponibles`;
  }
}
