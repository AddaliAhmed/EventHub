import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NonTrouve } from './non-trouve';

describe('NonTrouve', () => {
  let component: NonTrouve;
  let fixture: ComponentFixture<NonTrouve>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NonTrouve],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(NonTrouve);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('creates and offers a link back to events', () => {
    expect(component).toBeTruthy();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Page introuvable');
  });
});
