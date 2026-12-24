import { Component, input } from '@angular/core';

@Component({
  selector: 'app-details-evenement',
  standalone: true,
  styleUrl: './details-evenement.css',
  templateUrl: './details-evenement.html',
})
export class DetailsEvenement {
  readonly id = input.required<string>();
}
