import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'alc-root',
  styles: [],
  template: `
    <h1>{{ title() }}</h1>
    <main class="container">
      <router-outlet />
    </main>
  `,
})
export class App {
  protected readonly title = signal('Demo 03 - PokeDesk');
}
