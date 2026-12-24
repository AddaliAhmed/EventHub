import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CarteEvenement } from './carte-evenement';
import type { Evenement } from '../../modeles/evenement';

describe('CarteEvenement', () => {
  let component: CarteEvenement;
  let fixture: ComponentFixture<CarteEvenement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarteEvenement],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CarteEvenement);
    fixture.componentRef.setInput('evenement', {
      id: 1,
      titre: 'Atelier Angular',
      description: 'Atelier de test.',
      categorie: 'atelier',
      club: 'Club Informatique',
      date: new Date('2030-01-01T10:00:00'),
      lieu: 'Salle 1',
      capacite: 20,
      placesReservees: 2,
      gratuit: true,
    } satisfies Evenement);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('creates and displays its event', () => {
    expect(component).toBeTruthy();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Atelier Angular');
  });
});
