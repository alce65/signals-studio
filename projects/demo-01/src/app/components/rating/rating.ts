import { Component, input, model, output } from '@angular/core';
import { ValidRating } from '../../types/book';

@Component({
  imports: [],
  selector: 'alc-rating',
  styles: `
    :host {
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
    @for (value of [1, 2, 3, 4, 5]; track $index) {
      <svg
        xmlns="http://www.w3.org/2000/svg"
        version="1.1"
        width="1rem"
        height="1rem"
        class="icon"
        viewBox="0 0 1024 1024"
        [class.active]="value <= rating()"
        (click)="updateRating(value)"
      >
        <path
          d="M512 800l-218.688 114.944a41.6 41.6 0 0 1-60.288-43.776l41.792-243.52-176.96-172.416a41.6 41.6 0 0 1 23.04-70.912l244.48-35.52L474.688 127.36a41.6 41.6 0 0 1 74.56 0l109.376 221.504 244.48 35.52a41.6 41.6 0 0 1 23.04 70.912l-176.96 172.416 41.792 243.52a41.6 41.6 0 0 1-60.352 43.776L512 800z"
          fill="currentColor"
        />
      </svg>
    }
  `,
})
export class Rating {

  // Versión utilizando decoradores

  //   @Input({
  //     required: true,
  //   })
  //  rating!: ValidRating;

  //   @Output() protected ratingChange = new EventEmitter<ValidRating>();

  // versión utilizando signal queries

  // readonly rating = input.required<ValidRating>();
  // protected readonly ratingChange = output<ValidRating>();

  // protected updateRating(value: number) {
  //   this.ratingChange.emit(value as ValidRating);
  // }

  // versión utilizando signal model

  readonly rating = model.required<ValidRating>();

  protected updateRating(value: number) {
    this.rating.set(value as ValidRating);
  }
}
