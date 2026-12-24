import { Pipe, type PipeTransform } from '@angular/core';
import type { Categorie } from '../modeles/categorie';
import type { Evenement } from '../modeles/evenement';

export type FiltreCategorie = Categorie | 'toutes';

@Pipe({ name: 'filtreEvenements', standalone: true, pure: true })
export class FiltreEvenementsPipe implements PipeTransform {
  transform(
    evenements: readonly Evenement[],
    recherche: string,
    categorie: FiltreCategorie,
  ): Evenement[] {
    const terme = recherche.trim().toLocaleLowerCase();

    return evenements.filter((evenement) => {
      const correspondAuTexte =
        !terme ||
        evenement.titre.toLocaleLowerCase().includes(terme) ||
        evenement.club.toLocaleLowerCase().includes(terme);
      const correspondALaCategorie = categorie === 'toutes' || evenement.categorie === categorie;

      return correspondAuTexte && correspondALaCategorie;
    });
  }
}
