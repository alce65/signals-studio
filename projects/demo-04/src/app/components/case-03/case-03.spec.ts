import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Case03 } from './case-03';

describe('Case03', () => {
  let component: Case03;
  let fixture: ComponentFixture<Case03>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Case03],
    }).compileComponents();

    fixture = TestBed.createComponent(Case03);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
