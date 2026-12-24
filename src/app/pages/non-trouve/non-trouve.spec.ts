import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NonTrouve } from './non-trouve';

describe('NonTrouve', () => {
  let component: NonTrouve;
  let fixture: ComponentFixture<NonTrouve>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NonTrouve],
    }).compileComponents();

    fixture = TestBed.createComponent(NonTrouve);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
