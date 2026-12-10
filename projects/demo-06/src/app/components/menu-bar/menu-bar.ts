import { Component, input } from '@angular/core';
import { MenuOption } from '../../types/menu.option';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Menu, MenuContent, MenuItem } from '@angular/aria/menu';

@Component({
  selector: 'alc-menu-bar',
  imports: [Menu, MenuItem, MenuContent, RouterLink, RouterLinkActive],
  template: `
    <nav>
      <menu ngMenu [class.vertical]="isVertical()">
        <ng-template ngMenuContent>
          @for (option of options(); track option.path) {
            <li ngMenuItem [value]="option.path">
              <!-- <a href="{{ option.path }}">
              {{ option.label }}
            </a> -->
              <a [routerLink]="option.path" [routerLinkActive]="'active'">
                {{ option.label }}
              </a>
            </li>
          }
        </ng-template>
      </menu>
    </nav>
  `,
  styles: `
  :host{
    --color-primary: #bf31b8;
    --color-primary-hot: #df3dd7;
  }
    nav {

      padding: 0.5rem 1rem;
      border: 1px solid  color-mix(in srgb, var(--color-primary) 40%, transparent);
      width: fit-content;
      
      menu[ngMenu] {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        gap: 1rem;
      }

      .vertical {
        flex-direction: column;
        /*
        a {
          font-size: 1.8rem;
        } */
      }

      a {
        color: inherit;
        text-decoration: none;
        font-weight: bold;

        &.active {
          display: inline-block;
          color: var(--color-primary);
          border-bottom: 2px solid var(--color-primary-hot);
          transform: scale(1.1);
          transition: all 0.3s ease-in-out;
        }
      }
    }
  `,
})
export class MenuBar {
  // Sustituimos los valores propios del componente
  // por inputs requeridos, que se deben recibir desde el componente padre (App)
  // protected readonly options = signal<MenuOption[]>(MENU_OPTIONS);

  readonly options = input.required<MenuOption[]>();
  readonly isVertical = input(false);
}
