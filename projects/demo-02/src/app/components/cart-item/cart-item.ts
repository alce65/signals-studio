import { Component, computed, effect, model } from '@angular/core';
import { Item } from '../cart/cart';

@Component({
  imports: [],
  selector: 'alc-cart-item',
  styles: `
    :host {
      padding: 0.5rem 0;
      border-bottom: 1px solid #ccc;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      max-width: 400px;
      margin: 0 auto;
    }
    p {
      margin: 0;
      padding: 0;
    }
    .item {
      display: flex;
      justify-content: space-between;
    }
    .quantity {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: 0.5rem;
      button {
        padding: 0.2rem;
        border: none;
        background-color: #e2e4e5;
        cursor: pointer;
      }
    }
    .total {
      display: flex;
      justify-content: flex-end;
      text-align: center;
      output {
        font-weight: bold;
      }
    }
  `,
  template: `
    <div class="item">
      <p>{{ item().name }}</p>
      <p>{{ item().price }}€</p>
    </div>
    <div class="quantity">
      <button type="button" title="Disminuir 1" (click)="changeQuantity(-1)">➖</button>
      <output>{{ quantity() }}</output>
      <button type="button" title="Aumentar 1" (click)="changeQuantity(1)">➕</button>
      <button type="button" title="Cambiar a 1" (click)="changeQuantity()">🟣</button>
    </div>
    <div class="total">
      <p>
        Total: <output>{{ total() }}€</output>
      </p>
    </div>
  `,
})
export class CartItem {
  public readonly item = model.required<Item>();
  public readonly quantity = model.required<number>();
  protected readonly total = computed(() => this.item().price * this.quantity());

  protected changeQuantity(delta = 0): void {
    if (delta === 0) {
      this.quantity.set(1);
    } else {
      this.quantity.update((current) => Math.max(1, current + delta));
    }
  }


  private readonly logger = effect(() =>
    console.log(
      'Item updated',
      this.item(),
      'Quantity updated',
      this.quantity(),
      'Total updated',
      this.total(),
    ),
  );
}
