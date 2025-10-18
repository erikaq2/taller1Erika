import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Pokemon {
  id: number;
  name: string;
  sprites: {
    front_default: string;
    other: {
      'official-artwork': {
        front_default: string;
      };
    };
  };
  types: {
    slot: number;
    type: {
      name: string;
      url: string;
    };
  }[];
  abilities: {
    ability: {
      name: string;
      url: string;
    };
    is_hidden: boolean;
  }[];
  height: number;
  weight: number;
  base_experience: number;
}

@Injectable({
  providedIn: 'root'
})
export class RickmortyService {
  private apiUrl = 'https://pokeapi.co/api/v2/pokemon';

  constructor(private http: HttpClient) { }

  getPokemon(pokemonName: string = 'ditto'): Observable<Pokemon> {
    return this.http.get<Pokemon>(`${this.apiUrl}/${pokemonName}`);
  }

  getMultiplePokemon(): Observable<Pokemon[]> {
    const pokemonNames = ['pikachu', 'charizard', 'bulbasaur', 'squirtle', 'ditto', 'eevee'];
    const requests = pokemonNames.map(name => this.getPokemon(name));
    
    // Necesitamos combinar las requests
    return new Observable(observer => {
      const results: Pokemon[] = [];
      let completed = 0;

      pokemonNames.forEach((name, index) => {
        this.getPokemon(name).subscribe({
          next: (pokemon) => {
            results[index] = pokemon;
            completed++;
            
            if (completed === pokemonNames.length) {
              observer.next(results);
              observer.complete();
            }
          },
          error: (error) => {
            console.error(`Error fetching ${name}:`, error);
            completed++;
            
            if (completed === pokemonNames.length) {
              observer.next(results);
              observer.complete();
            }
          }
        });
      });
    });
  }
}