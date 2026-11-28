import { Component, computed, inject, input, signal } from '@angular/core';
import { Books } from '../../services/books';
import { Book } from '../../types/book';
import { Rating } from '../rating/rating';
import { JsonPipe } from '@angular/common';

@Component({
  imports: [Rating, JsonPipe],
  selector: 'alc-book-list',
  styles: `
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
    <ul>
      @for (item of filteredBooks(); track item.id) {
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
  readonly filter = input.required({
    transform: (value: string) => value.toLowerCase(),
  });

  readonly #bookService = inject(Books);

  protected readonly books = signal<Book[]>([]);
  protected readonly filteredBooks = computed(() => {
    return this.books().filter((book) => book.title.toLowerCase().includes(this.filter()));
  });

  constructor() {
    this.#bookService.getBooks().subscribe((books) => {
      this.books.set(books);
    });
  }
}
