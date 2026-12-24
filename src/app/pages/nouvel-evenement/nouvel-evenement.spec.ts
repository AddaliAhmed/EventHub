import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { dateFuture } from '../../validateurs/date-future';
import { EvenementsService } from '../../services/evenements';
import { NouvelEvenement } from './nouvel-evenement';

@Component({ standalone: true, template: '' })
class Destination {}

describe('NouvelEvenement', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NouvelEvenement],
      providers: [provideRouter([{ path: 'evenements/:id', component: Destination }])],
    }).compileComponents();
  });

  it('rejects past dates and accepts future dates', () => {
    const date = new FormControl('', { nonNullable: true, validators: [dateFuture()] });

    date.setValue('2020-01-01T10:00');
    expect(date.hasError('dateFuture')).toBe(true);

    date.setValue(new Date(Date.now() + 86_400_000).toISOString().slice(0, 16));
    expect(date.valid).toBe(true);
  });

  it('starts invalid and only becomes valid when all event fields meet their rules', () => {
    const fixture = TestBed.createComponent(NouvelEvenement);
    fixture.detectChanges();
    const component = fixture.componentInstance;
    expect(component.formulaire.invalid).toBe(true);
    expect((fixture.nativeElement as HTMLElement).querySelector('button')?.hasAttribute('disabled')).toBe(true);

    component.formulaire.controls.capacite.setValue(5.5);
    expect(component.formulaire.controls.capacite.hasError('pattern')).toBe(true);

    component.formulaire.setValue({
      titre: 'Atelier Angular',
      description: 'Un atelier pratique pour découvrir Angular.',
      categorie: 'atelier',
      club: 'Club Informatique',
      lieu: 'Salle 2',
      date: new Date(Date.now() + 86_400_000).toISOString().slice(0, 16),
      capacite: 20,
      gratuit: true,
    });
    fixture.detectChanges();

    expect(component.formulaire.valid).toBe(true);
    expect((fixture.nativeElement as HTMLElement).querySelector('button')?.hasAttribute('disabled')).toBe(false);
  });

  it('creates an event with zero reservations and navigates to its details', async () => {
    const fixture = TestBed.createComponent(NouvelEvenement);
    const component = fixture.componentInstance;
    const evenements = TestBed.inject(EvenementsService);
    const router = TestBed.inject(Router);
    component.formulaire.setValue({
      titre: 'Nouvel atelier web',
      description: 'Une séance pour apprendre les bases du développement web.',
      categorie: 'atelier',
      club: 'Club Informatique',
      lieu: 'Laboratoire 4',
      date: new Date(Date.now() + 86_400_000).toISOString().slice(0, 16),
      capacite: 25,
      gratuit: false,
    });

    await component.soumettre();

    const created = evenements.evenements().at(-1);
    expect(created?.titre).toBe('Nouvel atelier web');
    expect(created?.placesReservees).toBe(0);
    expect(created?.id).toBeGreaterThan(8);
    expect(router.url).toBe(`/evenements/${created?.id}`);
  });
});
