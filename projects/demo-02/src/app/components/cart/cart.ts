import { Component, computed, signal, WritableSignal } from '@angular/core';
import { CartItem } from '../cart-item/cart-item';
import { JsonPipe } from '@angular/common';

const ITEMS: Item[] = [
  { id: 1, name: 'Item 1', price: 10 },
  { id: 2, name: 'Otro Item 2', price: 20 },
  { id: 3, name: 'Un Item más', price: 30 },
];

export interface Item {
  id: number;
  name: string;
  price: number;
}

export interface CartItemState {
  item: Item;
  quantity: WritableSignal<number>  ;
}

@Component({
  imports: [CartItem, JsonPipe],
  selector: 'alc-cart',
  styles: `
    :host {
      display: block;
      max-width: 600px;
      margin: 0 auto;
      padding: 2rem;
      font-family: Arial, sans-serif;
    }
    ul {
      list-style: none;
      padding: 0;
    }
    li {
      padding: 0.5rem 0;
      border-bottom: 1px solid #ccc;
      display: flex;
      justify-content: space-between;
    }
  `,
  template: `
    <h2>Shopping Cart</h2>
    <ul>
      @for (cartItem of items(); track cartItem.item.id) {
        <alc-cart-item [item]="cartItem.item" [(quantity)]="cartItem.quantity" />
      }
      <li>
        <p><strong>Total</strong></p>
        <p><strong>{{ total() }}€</strong></p>
      </li>
    </ul>

    <pre>
      {{ items() | json }}
    </pre>
  `,
})
export class Cart {
  readonly items = signal<CartItemState[]>(ITEMS.map((item) => ({ item, quantity: signal(1) })));
  readonly total = computed(() => this.items().reduce((acc, cartItem) => acc + cartItem.item.price * cartItem.quantity(), 0));
}
