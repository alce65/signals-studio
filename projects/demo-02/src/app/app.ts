import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CartItem } from './components/cart-item/cart-item';

@Component({
  imports: [RouterOutlet, CartItem],
  selector: 'alc-root',
  styles: [],
  template: `
    <h1>Hello, {{ title() }}</h1>
    <alc-cart-item />

    <router-outlet />
  `,
})
export class App {
  protected readonly title = signal('demo-02');
}
