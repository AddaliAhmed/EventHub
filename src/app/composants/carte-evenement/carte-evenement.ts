import { DatePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Evenement } from '../../modeles/evenement';
import { EtatPlacesPipe } from '../../pipes/etat-places';

@Component({
  selector: 'app-carte-evenement',
  standalone: true,
  imports: [DatePipe, EtatPlacesPipe, RouterLink],
  styleUrl: './carte-evenement.css',
  templateUrl: './carte-evenement.html',
})
export class CarteEvenement {
  readonly evenement = input.required<Evenement>();
  readonly favori = output<number>();
  protected readonly estTermine = computed(() => this.evenement().date.getTime() < Date.now());
}
