import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CounterToolBar } from './counter-tool-bar';

describe('CounterToolBar', () => {
  let component: CounterToolBar;
  let fixture: ComponentFixture<CounterToolBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CounterToolBar],
    }).compileComponents();

    fixture = TestBed.createComponent(CounterToolBar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
