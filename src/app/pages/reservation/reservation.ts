import { Component, input } from '@angular/core';

@Component({
  selector: 'app-reservation-page',
  standalone: true,
  styleUrl: './reservation.css',
  templateUrl: './reservation.html',
})
export class ReservationPage {
  readonly id = input.required<string>();
}
