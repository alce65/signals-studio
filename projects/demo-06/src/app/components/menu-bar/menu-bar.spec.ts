import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MenuBar } from './menu-bar';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';

describe('MenuBar', () => {
  let component: MenuBar;
  let fixture: ComponentFixture<MenuBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuBar],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(MenuBar);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('options', [
      { label: 'Home', route: '/home' },
      { label: 'About', route: '/about' },])
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the menu items', () => {
    const options = component['options']();
    options.forEach((option, index) => {
      const itemElement: HTMLLIElement = fixture.debugElement.queryAll(By.css('li'))[index].nativeElement;
      expect(itemElement.textContent).toContain(option.label);
    });
  });
});
