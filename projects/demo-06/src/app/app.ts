import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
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
    </header>

    <router-outlet />
  `,
})
export class App {
  protected readonly title = signal('Demo 06');
  protected readonly subtitle = signal('Accesible tabs with Angular Aria');
}
