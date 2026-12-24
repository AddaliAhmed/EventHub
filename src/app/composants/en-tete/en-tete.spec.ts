import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { EnTete } from './en-tete';

describe('EnTete', () => {
  let component: EnTete;
  let fixture: ComponentFixture<EnTete>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnTete],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(EnTete);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('creates and displays the disconnected login link', () => {
    expect(component).toBeTruthy();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Connexion');
  });
});
