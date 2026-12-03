import { Component, computed, input } from '@angular/core';
import { Pokemon } from '../../types/poke';
import { TitleCasePipe } from '@angular/common';
import { PokeImagePipe } from '../../pipes/poke-image-pipe';
import { RouterLink } from '@angular/router';

@Component({
  imports: [TitleCasePipe, PokeImagePipe, RouterLink],
  selector: 'alc-poke-card',
  styles: `
    :host {
      display: block;
      border: 1px solid #ccc;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      padding: 1rem;
      margin: 0.5rem;
      text-align: center;
      transition: all 0.5s ease-in-out;

      &:hover {
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
        transform: translateY(-4px);
      }
    }
    h3 {
      margin: 0;
    }

    img {
      width: 100px;
      height: 100px;
    }
    a {
      text-decoration: none;
      color: inherit;
    }
  `,
  template: `
    <a [routerLink]="pokeId() + '/' + poke().name">
      <h3>{{ poke().name | titlecase }}</h3>
      <img src="{{ poke().url | pokeImage }}" alt="{{ poke().name }}" width="100" height="100" />
    </a>
  `,
})
export class PokeCard {
  public readonly poke = input.required<Pokemon>();
  public readonly pokeId = computed(() => this.poke().url.split('/')[6]);
}
