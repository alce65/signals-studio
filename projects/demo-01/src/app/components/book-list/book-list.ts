import { Component, inject, signal } from '@angular/core';
import { Books } from '../../services/books';
import { Book } from '../../types/book';
import { Rating } from '../rating/rating';
import { JsonPipe } from '@angular/common';

@Component({
  imports: [Rating, JsonPipe],
  selector: 'alc-book-list',
  styles: `
    input {
      padding: 0.5rem;
      border: 1px solid #ccc;
      border-radius: 4px;
      margin-bottom: 1rem;
      width: 100%;
    }
    ul {
      list-style: none;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    li {
      background-color: #f9f9f9;
      border: 1px solid #ccc;
      border-radius: 4px;
      padding: 0.1rem 0.5rem;
      display: flex;
      justify-content: space-between;
    }
  `,
  template: `
    <div class="filter">
      <input type="text" placeholder="Search..." />
    </div>
    <ul>
      @for (item of books(); track item.id) {
        <li>
          <p>{{ item.title }}</p>
          <!-- <alc-rating [rating]="item.rating" (ratingChange)="item.rating = $event"/> -->
          <alc-rating [(rating)]="item.rating" />
        </li>
      }
    </ul>
    <pre>{{ books() | json }}</pre>
  `,
})
export class BookList {
  readonly #bookService = inject(Books);

  protected readonly books = signal<Book[]>([]);

  constructor() {
    this.#bookService.getBooks().subscribe((books) => {
      this.books.set(books);
    });
  }
}
