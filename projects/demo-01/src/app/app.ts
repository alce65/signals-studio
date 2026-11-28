import { Component, signal } from '@angular/core';
import { BookList } from './components/book-list/book-list';

@Component({
  imports: [BookList],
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
    <alc-book-list />
  `,
})
export class App {
  protected readonly title = signal('Books');
}
