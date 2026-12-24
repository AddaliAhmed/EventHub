import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SessionService } from '../../services/session';

@Component({
  selector: 'app-en-tete',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  styleUrl: './en-tete.css',
  templateUrl: './en-tete.html',
})
export class EnTete {
  protected readonly session = inject(SessionService);
}
