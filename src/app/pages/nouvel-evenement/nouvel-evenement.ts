import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import type { Categorie } from '../../modeles/categorie';
import type { Evenement } from '../../modeles/evenement';
import { EvenementsService } from '../../services/evenements';
import { dateFuture } from '../../validateurs/date-future';

@Component({
  selector: 'app-nouvel-evenement',
  standalone: true,
  imports: [ReactiveFormsModule],
  styleUrl: './nouvel-evenement.css',
  templateUrl: './nouvel-evenement.html',
})
export class NouvelEvenement {
  private readonly evenementsService = inject(EvenementsService);
  private readonly router = inject(Router);

  readonly formulaire = new FormGroup({
    titre: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(5), Validators.maxLength(60)],
    }),
    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(20)],
    }),
    categorie: new FormControl<Categorie>('atelier', { nonNullable: true, validators: [Validators.required] }),
    club: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    lieu: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    date: new FormControl('', { nonNullable: true, validators: [Validators.required, dateFuture()] }),
    capacite: new FormControl<number | null>(null, {
      validators: [Validators.required, Validators.min(5), Validators.pattern(/^[0-9]+$/)],
    }),
    gratuit: new FormControl(false, { nonNullable: true }),
  });

  async soumettre(): Promise<void> {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const valeurs = this.formulaire.getRawValue();
    const evenement: Omit<Evenement, 'id'> = {
      titre: valeurs.titre.trim(),
      description: valeurs.description.trim(),
      categorie: valeurs.categorie,
      club: valeurs.club.trim(),
      lieu: valeurs.lieu.trim(),
      date: new Date(valeurs.date),
      capacite: valeurs.capacite!,
      placesReservees: 0,
      gratuit: valeurs.gratuit,
    };

    const nouvelEvenement = this.evenementsService.creer(evenement);
    await this.router.navigateByUrl(`/evenements/${nouvelEvenement.id}`);
  }
}
