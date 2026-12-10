import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TabsAccessible } from './tabs-accessible';

describe('TabsAccessible', () => {
  let component: TabsAccessible;
  let fixture: ComponentFixture<TabsAccessible>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabsAccessible],
    }).compileComponents();

    fixture = TestBed.createComponent(TabsAccessible);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
