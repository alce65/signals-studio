import { Component, effect, inject, input } from '@angular/core';
import { PokeRepo } from '../../services/poke-repo';
import { JsonPipe } from '@angular/common';

@Component({
  imports: [JsonPipe],
  selector: 'alc-poke-details',
  styles: `
    p {
      font-size: 1rem;
      margin: 0;
      color: #333;
    }
    .poke-details {
      margin: 0 auto;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: .5rem;
      background-color: #fff;
      padding: 20px;
      border-radius: 10px;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
      max-width: 100%;
      width: 350px;
      text-align: center;
    }

    .type-badge {
      display: inline-block;
      background-color: #444;
      color: #fff;
      padding: 5px 12px;
      border-radius: 20px;
      margin: 2px 4px;
      font-weight: bold;
    }

    .back-link {
      margin-top: 20px;
      text-decoration: none;
      color: #007bff;
      font-weight: bold;
      font-size: 0.75rem;

      &:hover {
        text-decoration: underline;
      }
      &::before {
        content: '← ';
      }
    }
  `,
  template: `
    @if (fullPokeResource.isLoading()) {
      <p>Loading...</p>
      ()
    } @else if (fullPokeResource.error()) {
      <p>Error: {{ fullPokeResource.error()?.message }}</p>
    } @else if (fullPokeResource.value(); as poke) {
      <section class="poke-details">
        <img
          src="{{ poke?.sprites.front_default }}"
          alt="{{ poke?.name }}"
          width="200"
          height="200"
        />
        <h2>{{ poke?.name }}</h2>
        <div>
          @for (type of poke?.types; track type.type.name) {
            <span class="type-badge">{{ type.type.name }}</span>
          }
        </div>
        <p>Height: {{ poke?.height }}</p>
        <p>Weight: {{ poke?.weight }}</p>
        <a [href]="['']" class="back-link"> Ver todos los pokemons </a>
      </section>
    }
    <pre>{{ fullPokeResource.value() | json }}</pre>
  `,
})
export class PokeDetails {
  readonly pokeId = input<string>('');
  readonly name = input<string>('');
  readonly #pokeRepo = inject(PokeRepo);

  protected readonly fullPokeResource = this.#pokeRepo.getPokemonById(this.pokeId, this.name);

  readonly #showId = effect(() => {
    console.log('pokeId', this.pokeId());
    console.log('name', this.name());
  });
}
