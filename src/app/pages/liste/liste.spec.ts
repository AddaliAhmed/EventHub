import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Liste } from './liste';

describe('Liste', () => {
  let component: Liste;
  let fixture: ComponentFixture<Liste>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Liste],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Liste);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('creates and displays the initial event cards', () => {
    expect(component).toBeTruthy();
    expect((fixture.nativeElement as HTMLElement).querySelectorAll('app-carte-evenement').length).toBe(8);
  });
});
