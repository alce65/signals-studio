import { Component, signal } from '@angular/core';
import NAMES from '../../data/names.json';
import { TitleCasePipe } from '../../pipes/title-case-pipe';

@Component({
  imports: [TitleCasePipe],
  selector: 'alc-case-03',
  styles: `
    .container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .names {
      list-style-type: none;
      padding: 0;
    }
  `,
  template: `
    <div class="container">
      <h1>Case 03</h1>
      <ul class="names">
        @for (name of names(); track $index) {
          <li>{{ name | titleCase }}</li>
        }
      </ul>
      <p>Count: {{ count() }}</p>
      <button (click)="count.update((c) => c + 1)">Increment Count</button>
    </div>
  `,
})
export class Case03 {
  protected readonly names = signal(NAMES);
  protected readonly count = signal(1);
}
