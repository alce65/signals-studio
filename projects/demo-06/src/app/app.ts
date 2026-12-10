import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuBar } from './components/menu-bar/menu-bar';
import { menuOptions } from './app.routes';
import { CounterToolBar } from './components/counter-tool-bar/counter-tool-bar';

@Component({
  imports: [RouterOutlet, MenuBar, CounterToolBar],
  selector: 'alc-root',
  styles: `
    header {
      margin-bottom: 2rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      h1, p {
        margin: 0;
      }
    }
  `,
  template: `
    <header aria-label="Header">
      <h1>{{ title() }}</h1>
      <p>{{ subtitle() }}</p>
      <alc-menu-bar [options]="menuOptions()" />
      <alc-counter-tool-bar />
    </header>

    <router-outlet />
  `,
})
export class App {
  protected readonly title = signal('Demo 06');
  protected readonly subtitle = signal('Accesible tabs with Angular Aria');
  protected readonly menuOptions = signal(menuOptions);
}
