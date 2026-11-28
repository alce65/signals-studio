import { Component, model, signal } from '@angular/core';
import { BookList } from './components/book-list/book-list';
import { BookFilter } from './components/book-filter/book-filter';

@Component({
  imports: [BookList, BookFilter],
  selector: 'alc-root',
  styles: `
    :host {
      display: block;
      max-width: 600px;
      margin: 0 auto;
      padding: 2rem;
      font-family: Arial, sans-serif;
    }
    h1 {
      text-align: center;
    }

  `,
  template: `
    <h1>{{ title() }}</h1>
    <alc-book-filter [(filter)]="filter" />
    <p> Filter: {{ filter() }}</p>
    <alc-book-list [filter]="filter()" />
  `,
})
export class App {
  protected readonly title = signal('Books');
  protected readonly filter = model<string>('');
}
