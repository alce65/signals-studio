import { Component, inject, signal } from '@angular/core';
import { Books } from './services/books';
import { Book } from './types/book';

@Component({
  imports: [],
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
    .rating {
      display: flex;
      align-items: center;
      gap: 0.2rem;
    }
    .icon {
      color: #ccc;
    }
    .active {
      color: gold;
    }
  `,
  template: `
    <h1>{{ title() }}</h1>
    <div class="filter">
      <input type="text" placeholder="Search..." />
    </div>
    <ul>
      @for (item of books(); track $index) {
        <li>
          <p>{{ item.title }}</p>
          <div class="rating">
            @for (value of [1, 2, 3, 4, 5]; track $index) {
              <svg
                xmlns="http://www.w3.org/2000/svg"
                version="1.1"
                width="1rem"
                height="1rem"
                class="icon"
                viewBox="0 0 1024 1024"
                [class.active]="value <= item.rating"
                (click)="updateRating(item, value)"
              >
                <path
                  d="M512 800l-218.688 114.944a41.6 41.6 0 0 1-60.288-43.776l41.792-243.52-176.96-172.416a41.6 41.6 0 0 1 23.04-70.912l244.48-35.52L474.688 127.36a41.6 41.6 0 0 1 74.56 0l109.376 221.504 244.48 35.52a41.6 41.6 0 0 1 23.04 70.912l-176.96 172.416 41.792 243.52a41.6 41.6 0 0 1-60.352 43.776L512 800z"
                  fill="currentColor"
                />
              </svg>
            }
          </div>
        </li>
      }
    </ul>
  `,
})
export class App {
  readonly #bookService = inject(Books);

  protected readonly books = signal<Book[]>([]);

  protected readonly title = signal('Books');

  constructor() {
    this.#bookService.getBooks().subscribe((books) => {
      this.books.set(books);
    });
  }

  protected updateRating(book: Book, rating: number) {
    // Implementation for updating the rating
    this.books.update((currentBooks) => {
      return currentBooks.map((b) => {
        if (b.id === book.id) {
          return { ...b, rating: rating as 0 | 1 | 2 | 3 | 4 | 5 };
        }
        return b;
      });
    }); 

  }
}
