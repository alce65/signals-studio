import { Toolbar, ToolbarWidget } from '@angular/aria/toolbar';
import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  imports: [Toolbar, ToolbarWidget, JsonPipe],
  selector: 'alc-counter-tool-bar',
  styles: `
    :host {
      display: block;
      padding: 0.5rem;
      background-color: #f0f0f0;
      border-bottom: 1px solid #ccc;
      width: fit-content;
    }
    div[ngToolbar] {
      display: flex;
      gap: 0.5rem;
      button[ngToolbarWidget] {
        padding: 0.5rem 1rem;
        border-radius: 0.25rem;
        border: 1px solid #ccc;
        background-color: #f9f9f9;
        cursor: pointer;
        &:hover {
          background-color: #e9e9e9;
        }
        &[aria-pressed='true'] {
          background-color: #804848;
          color: white;
        }
        &.active {
          border: 2px solid #dea0a0;
        }
      }
    }

    .separator {
      width: 1px;
      background-color: #ccc;
      margin: 0 0.5rem;
    }
  `,
  template: `
    <div ngToolbar aria-label="Counter Toolbar">
      <button ngToolbarWidget type="button" value="Incrementar" aria-label="Incrementar">➕</button>
      <button ngToolbarWidget type="button" value="Decrementar" aria-label="Decrementar">➖</button>
      <div class="separator" role="separator"></div>
      <button ngToolbarWidget type="button" value="Resetear" aria-label="Resetear">🟣</button>
      <div class="separator" role="separator"></div>
      <button
        ngToolbarWidget
        type="button"
        value="double"
        aria-label="Double"
        [aria-pressed]="double()"
        (click)="double.update((current) => !current)"
        [class.active]="btn_double.active()"
        #btn_double="ngToolbarWidget"
      >
        x2
      </button>
    </div>
    <p>Reset focus:{{ btn_double.active() }} -- Reset disabled:{{ btn_double.disabled() }}</p>
  `,
})
export class CounterToolBar {
  protected readonly double = signal(false);
}
