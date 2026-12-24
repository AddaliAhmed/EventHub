import { TestBed } from '@angular/core/testing';
import { SessionService } from './session';

describe('SessionService', () => {
  let session: SessionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    session = TestBed.inject(SessionService);
  });

  it('connects the student demo account and exposes its user and role', () => {
    expect(session.connecter('etudiant@iset.tn', 'etudiant123')).toBe(true);
    expect(session.utilisateurConnecte()?.role).toBe('etudiant');
    expect(session.connecte()).toBe(true);
    expect(session.obtenirRole()).toBe('etudiant');
  });

  it('connects the organizer demo account and disconnects cleanly', () => {
    expect(session.connecter('club@iset.tn', 'club123')).toBe(true);
    expect(session.utilisateurConnecte()?.role).toBe('organisateur');
    expect(session.role()).toBe('organisateur');

    session.deconnecter();
    expect(session.connecte()).toBe(false);
    expect(session.utilisateurConnecte()).toBeNull();
  });

  it('rejects incorrect credentials', () => {
    expect(session.connecter('etudiant@iset.tn', 'incorrect')).toBe(false);
    expect(session.estConnecte()).toBe(false);
  });
});
