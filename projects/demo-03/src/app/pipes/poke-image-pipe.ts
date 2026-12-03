import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'pokeImage',
})
export class PokeImagePipe implements PipeTransform {
  transform(pokeUrl: string): string | null {
    if (!pokeUrl) {
      return null;
    }
    const urlBase = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/';
    const pokeId = Number(pokeUrl.split('/')[6]);
    return `${urlBase}${pokeId}.png`;
  }
}
