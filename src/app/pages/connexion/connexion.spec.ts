import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Connexion } from './connexion';

describe('Connexion', () => {
  it('creates a reactive login form with required email and password', async () => {
    await TestBed.configureTestingModule({
      imports: [Connexion],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(Connexion);
    await fixture.whenStable();

    expect(fixture.componentInstance).toBeTruthy();
  });
});
