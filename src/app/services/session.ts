import { Injectable, signal } from '@angular/core';
import type { Utilisateur } from '../modeles/utilisateur';

interface CompteDemo {
  email: string;
  motDePasse: string;
  utilisateur: Utilisateur;
}

@Injectable({ providedIn: 'root' })
export class SessionService {
  private readonly etat = signal<Utilisateur | null>(null);
  readonly utilisateurConnecte = this.etat.asReadonly();

  private readonly comptes: CompteDemo[] = [
    {
      email: 'etudiant@iset.tn',
      motDePasse: 'etudiant123',
      utilisateur: {
        email: 'etudiant@iset.tn',
        nom: 'Étudiant',
        role: 'etudiant',
      },
    },
    {
      email: 'club@iset.tn',
      motDePasse: 'club123',
      utilisateur: {
        email: 'club@iset.tn',
        nom: 'Club organisateur',
        role: 'organisateur',
      },
    },
  ];

  connecter(email: string, motDePasse: string): boolean {
    const compte = this.comptes.find(
      (element) => element.email === email && element.motDePasse === motDePasse,
    );
    if (!compte) {
      return false;
    }

    this.etat.set({ ...compte.utilisateur });
    return true;
  }

  deconnecter(): void {
    this.etat.set(null);
  }

  estConnecte(): boolean {
    return this.etat() !== null;
  }

  obtenirRole(): Utilisateur['role'] | null {
    return this.etat()?.role ?? null;
  }
}
