import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import NAMES from '../../data/names.json';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [],
  selector: 'alc-case-01',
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
    <h1>Case 01</h1>
    <ul class="names">
      @for (name of names(); track $index) {
        <li>{{ convertToTitleCase(name) }}</li>
      }
    </ul>
    <p>Count: {{ count() }}</p>
    <button (click)="count.update((c) => c + 1)">Increment Count</button>
  </div>
  `,
})
export class Case01 {
  protected readonly names = signal(NAMES);
  protected readonly count = signal(1);
  convertToTitleCase(name: string): string {
    const lowerName = name.toLowerCase();
    const aName = lowerName.split(' ');
    const titleCaseName = aName.map((n) => {
      return n.charAt(0).toUpperCase() + n.slice(1);
    }).join(' ');
    console.log('Convert Name', titleCaseName);
    return titleCaseName;
  }
}
