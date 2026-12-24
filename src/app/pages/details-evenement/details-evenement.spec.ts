import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { DetailsEvenement } from './details-evenement';

describe('DetailsEvenement', () => {
  let fixture: ComponentFixture<DetailsEvenement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsEvenement],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(DetailsEvenement);
    fixture.componentRef.setInput('id', '1');
    fixture.detectChanges();
  });

  it('displays a reservation link for an event with normal availability', () => {
    const contenu = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(contenu).toContain('Initiation au développement web');
    expect(contenu).toContain('Club Informatique');
    expect(contenu).toContain('Laboratoire 3');
    expect(contenu).toContain('18 / 24');
    expect(fixture.nativeElement.querySelector('progress')?.getAttribute('max')).toBe('24');
    expect(fixture.nativeElement.querySelector('.bouton')).not.toBeNull();
  });

  it('displays a reservation link when exactly one place remains', () => {
    fixture.componentRef.setInput('id', '3');
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.bouton')).not.toBeNull();
  });

  it('hides the reservation link when the event is full or finished', () => {
    fixture.componentRef.setInput('id', '2');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.bouton')).toBeNull();

    fixture.componentRef.setInput('id', '8');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.bouton')).toBeNull();
  });

  it('shows the not-found message for an unknown event ID', () => {
    fixture.componentRef.setInput('id', '999');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Événement introuvable');
  });
});
