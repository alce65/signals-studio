import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TabsAria } from './tabs-aria';

describe('TabsAria', () => {
  let component: TabsAria;
  let fixture: ComponentFixture<TabsAria>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabsAria],
    }).compileComponents();

    fixture = TestBed.createComponent(TabsAria);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
