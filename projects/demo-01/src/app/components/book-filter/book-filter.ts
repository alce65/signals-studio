import { Component, model } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  imports: [FormsModule],
  selector: 'alc-book-filter',
  styles: `
    input {
      padding: 0.5rem;
      border: 1px solid #ccc;
      border-radius: 4px;
      margin-bottom: 1rem;
      width: 100%;
    }
  `,
  template: `<input type="text" placeholder="Search..." [(ngModel)]="filter" /> `,
})
export class BookFilter {
  readonly filter = model.required<string>();
}
