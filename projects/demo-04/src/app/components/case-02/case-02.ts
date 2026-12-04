import { Component, computed, signal } from '@angular/core';
import NAMES from '../../data/names.json';

@Component({
  imports: [],
  selector: 'alc-case-02',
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
      <h1>Case 02</h1>
      <ul class="names">
        @for (name of titleCaseNames(); track $index) {
          <li>{{ name }}</li>
        }
      </ul>
      <p>Count: {{ count() }}</p>
      <button (click)="count.update((c) => c + 1)">Increment Count</button>
    </div>
  `,
})
export class Case02 {
  protected readonly names = NAMES;
  protected readonly count = signal(1);
  protected readonly titleCaseNames = computed(
    () => this.names.map((name) => this.convertToTitleCase(name))
  )

  convertToTitleCase(name: string): string {
    const lowerName = name.toLowerCase();
    const aName = lowerName.split(' ');
    const titleCaseName = aName
      .map((n) => {
        return n.charAt(0).toUpperCase() + n.slice(1);
      })
      .join(' ');
    console.log('Convert Name', titleCaseName);
    return titleCaseName;
  }
}
