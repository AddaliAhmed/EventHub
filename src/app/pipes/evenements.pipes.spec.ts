import type { Evenement } from '../modeles/evenement';
import { FiltreEvenementsPipe } from './filtre-evenements';
import { TriEvenementsPipe } from './tri-evenements';
import { EtatPlacesPipe } from './etat-places';

const exemples: Evenement[] = [
  {
    id: 1,
    titre: 'Atelier Angular',
    description: '',
    categorie: 'atelier',
    club: 'Club Informatique',
    date: new Date('2027-04-10T10:00:00'),
    lieu: 'Salle A',
    capacite: 10,
    placesReservees: 8,
    gratuit: true,
  },
  {
    id: 2,
    titre: 'Conférence campus',
    description: '',
    categorie: 'conference',
    club: 'Club Science',
    date: new Date('2027-03-10T10:00:00'),
    lieu: 'Salle B',
    capacite: 10,
    placesReservees: 2,
    gratuit: false,
  },
];

describe('pipes d’événements', () => {
  it('combine une recherche insensible à la casse avec la catégorie', () => {
    const resultat = new FiltreEvenementsPipe().transform(exemples, 'CLUB', 'atelier');

    expect(resultat.map((evenement) => evenement.id)).toEqual([1]);
  });

  it('recherche aussi dans les titres sans tenir compte de la casse', () => {
    const resultat = new FiltreEvenementsPipe().transform(exemples, 'ANGULAR', 'toutes');

    expect(resultat.map((evenement) => evenement.id)).toEqual([1]);
  });

  it('combine le filtre catégorie sans texte et conserve les événements correspondants', () => {
    const resultat = new FiltreEvenementsPipe().transform(exemples, '', 'conference');

    expect(resultat.map((evenement) => evenement.id)).toEqual([2]);
  });

  it('trie les résultats filtrés par date et par places sans modifier la source', () => {
    const filtre = new FiltreEvenementsPipe();
    const tri = new TriEvenementsPipe();
    const resultatFiltre = filtre.transform(exemples, 'club', 'toutes');

    expect(tri.transform(resultatFiltre, 'date-asc').map((evenement) => evenement.id)).toEqual([2, 1]);
    expect(tri.transform(resultatFiltre, 'date-desc').map((evenement) => evenement.id)).toEqual([1, 2]);
    expect(tri.transform(resultatFiltre, 'places').map((evenement) => evenement.id)).toEqual([2, 1]);
    expect(exemples.map((evenement) => evenement.id)).toEqual([1, 2]);
  });

  it('affiche les messages de disponibilité avec un seuil configurable', () => {
    const pipe = new EtatPlacesPipe();

    expect(pipe.transform({ ...exemples[0], placesReservees: 10 })).toBe('Complet');
    expect(pipe.transform({ ...exemples[0], placesReservees: 9 })).toBe('Dernière place !');
    expect(pipe.transform({ ...exemples[0], placesReservees: 7 })).toBe('Plus que 3 places');
    expect(pipe.transform(exemples[0])).toBe('Plus que 2 places');
    expect(pipe.transform({ ...exemples[0], placesReservees: 5 })).toBe('5 places disponibles');
    expect(pipe.transform({ ...exemples[0], placesReservees: 4 }, 7)).toBe('Plus que 6 places');
  });
});
