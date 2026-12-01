import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cart } from './components/cart/cart';

@Component({
  imports: [RouterOutlet, Cart],
  selector: 'alc-root',
  styles: [],
  template: `
    <h1>Hello, {{ title() }}</h1>
    <alc-cart/>

    <router-outlet />
  `,
})
export class App {
  protected readonly title = signal('demo-02');
}
