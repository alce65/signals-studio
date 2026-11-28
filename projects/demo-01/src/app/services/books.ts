import { Service } from '@angular/core';
import BOOKS from './books-data.json';
import { of } from 'rxjs';
import { Book } from '../types/book';

@Service()
export class Books {
  readonly books: Book[] = BOOKS as Book[];

  getBooks() {
    return of(this.books);
  }
}
