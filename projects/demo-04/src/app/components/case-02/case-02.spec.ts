import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Case02 } from './case-02';

describe('Case02', () => {
  let component: Case02;
  let fixture: ComponentFixture<Case02>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Case02],
    }).compileComponents();

    fixture = TestBed.createComponent(Case02);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
