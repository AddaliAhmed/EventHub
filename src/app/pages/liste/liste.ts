import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { FiltreEvenementsPipe, type FiltreCategorie } from '../../pipes/filtre-evenements';
import { TriEvenementsPipe, type TriEvenements } from '../../pipes/tri-evenements';
import { EvenementsService } from '../../services/evenements';

@Component({
  selector: 'app-liste',
  standalone: true,
  imports: [CarteEvenement, FormsModule, FiltreEvenementsPipe, TriEvenementsPipe],
  styleUrl: './liste.css',
  templateUrl: './liste.html',
})
export class Liste {
  protected readonly evenementsService = inject(EvenementsService);
  protected recherche = '';
  protected categorie: FiltreCategorie = 'toutes';
  protected tri: TriEvenements = 'date-asc';
  private readonly favorisIds = signal<number[]>([]);
  protected readonly nombreFavoris = computed(() => this.favorisIds().length);

  protected changerCategorie(event: Event): void {
    this.categorie = (event.target as HTMLSelectElement).value as FiltreCategorie;
  }

  protected changerTri(event: Event): void {
    this.tri = (event.target as HTMLSelectElement).value as TriEvenements;
  }

  protected ajouterFavori(id: number): void {
    this.favorisIds.update((favoris) => (favoris.includes(id) ? favoris : [...favoris, id]));
  }
}
