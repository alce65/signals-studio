import { Component, inject } from '@angular/core';
import { PokeRepo } from '../../services/poke-repo';
import { PokeCard } from '../poke-card/poke-card';

@Component({
  imports: [PokeCard],
  selector: 'alc-poke-list',
  styles: `
  ul {
    list-style: none;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 1rem;
  }
  `,
  template: `
    <h2>Pokemon List</h2>
    @if (pokeResource.isLoading()) {
      <p>Loading...</p>
      ()
    } @else if (pokeResource.error()) {
      <p>Error: {{ pokeResource.error()?.message }}</p>
    } @else if (pokeResource.value()) {
      <ul>
        @let pokeList = pokeResource.value();
        @for (poke of pokeList?.results ?? []; track poke.name) {
          <alc-poke-card [poke]="poke" />
        }
      </ul>
    }
  `,
})
export class PokeList {
  readonly #pokeRepo = inject(PokeRepo);

  protected readonly pokeResource = this.#pokeRepo.getAllPokemon();
}
