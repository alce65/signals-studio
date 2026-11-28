export interface Book {
  id: number;
  title: string;
  author: string;
  rating: ValidRating;
}

export type ValidRating = 1 | 2 | 3 | 4 | 5;
