import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SessionService } from '../../services/session';

@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [ReactiveFormsModule],
  styleUrl: './connexion.css',
  templateUrl: './connexion.html',
})
export class Connexion {
  private readonly session = inject(SessionService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly formulaire = new FormGroup({
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    motDePasse: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });
  protected erreurIdentifiants = false;

  async soumettre(): Promise<void> {
    this.erreurIdentifiants = false;
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const { email, motDePasse } = this.formulaire.getRawValue();
    if (!this.session.connecter(email, motDePasse)) {
      this.erreurIdentifiants = true;
      return;
    }

    const retour = this.route.snapshot.queryParamMap.get('retour');
    const destination = retour?.startsWith('/') && !retour.startsWith('//') ? retour : '/evenements';
    await this.router.navigateByUrl(destination);
  }
}
