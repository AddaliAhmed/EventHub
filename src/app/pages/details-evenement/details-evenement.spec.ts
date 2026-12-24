import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetailsEvenement } from './details-evenement';

describe('DetailsEvenement', () => {
  let component: DetailsEvenement;
  let fixture: ComponentFixture<DetailsEvenement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsEvenement],
    }).compileComponents();

    fixture = TestBed.createComponent(DetailsEvenement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
