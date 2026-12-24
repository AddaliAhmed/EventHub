import { Component, computed, inject, signal } from '@angular/core';
import { CarteEvenement } from '../composants/carte-evenement';
import { EvenementsService } from '../services/evenements';

@Component({
  selector: 'app-liste',
  standalone: true,
  imports: [CarteEvenement],
  template: `
    <section aria-labelledby="titre-evenements">
      <div class="titre-section">
        <div>
          <h1 id="titre-evenements">Événements étudiants</h1>
          <p>Découvrez les prochains rendez-vous du campus.</p>
        </div>
        <p class="compteur-favoris" aria-live="polite">Favoris : {{ nombreFavoris() }}</p>
      </div>

      <div class="grille-evenements">
        @for (evenement of evenementsService.evenements(); track evenement.id) {
          <app-carte-evenement
            [evenement]="evenement"
            (favori)="ajouterFavori($event)"
          />
        } @empty {
          <p class="aucun-evenement">Aucun événement n’est disponible pour le moment.</p>
        }
      </div>
    </section>
  `,
  styles: `
    .titre-section { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1.5rem; }
    h1 { margin: 0 0 0.5rem; color: #173b70; }
    .titre-section p { margin: 0; color: #4b5563; }
    .titre-section .compteur-favoris { padding: 0.65rem 0.9rem; border-radius: 0.5rem; background: #e8effa; color: #173b70; font-weight: 700; }
    .grille-evenements { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); gap: 1rem; }
    .aucun-evenement { grid-column: 1 / -1; padding: 2rem; border: 1px dashed #9ca3af; border-radius: 0.75rem; text-align: center; }
    @media (max-width: 36rem) { .titre-section { align-items: flex-start; flex-direction: column; } }
  `,
})
export class Liste {
  protected readonly evenementsService = inject(EvenementsService);
  private readonly favorisIds = signal<number[]>([]);
  protected readonly nombreFavoris = computed(() => this.favorisIds().length);

  protected ajouterFavori(id: number): void {
    this.favorisIds.update((favoris) => (favoris.includes(id) ? favoris : [...favoris, id]));
  }
}
