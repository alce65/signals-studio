import { httpResource, HttpResourceRef } from '@angular/common/http';
import { Service, signal, Signal } from '@angular/core';
import { FullPokemon, PokeResponse } from '../types/poke';


@Service()
export class PokeRepo {
  readonly #urlAPI = 'https://pokeapi.co/api/v2';

  // readonly http = inject(HttpClient);

  // getPokemons(): Observable<any> {
    //   return this.http.get(this.#url);
    // }

    getAllPokemon(): HttpResourceRef<PokeResponse | undefined> {
      console.log('getAllPokemon');
      const url = this.#urlAPI + '/pokemon?limit=20';
      return httpResource<PokeResponse>(() => url);
  }

  getPokemonById(pokeId: Signal<string>, name: Signal<string>): HttpResourceRef<FullPokemon | undefined> {
    console.log('getPokemonById', pokeId());
    // const url =  signal(`${this.#urlAPI}/pokemon/${pokeId()}`);
    // console.log('url', url);
    return httpResource<FullPokemon>(() =>`${this.#urlAPI}/pokemon/${pokeId()}`);
  }
}
