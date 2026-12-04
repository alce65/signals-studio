import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Case01 } from './case-01';

describe('Case01', () => {
  let component: Case01;
  let fixture: ComponentFixture<Case01>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Case01],
    }).compileComponents();

    fixture = TestBed.createComponent(Case01);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
