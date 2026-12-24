import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Connexion1 } from './connexion1';

describe('Connexion1', () => {
  let component: Connexion1;
  let fixture: ComponentFixture<Connexion1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Connexion1],
    }).compileComponents();

    fixture = TestBed.createComponent(Connexion1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
