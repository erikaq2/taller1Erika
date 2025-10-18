import { Component, OnInit } from '@angular/core';
import { RickmortyService, Pokemon } from '../services/rickmorty.service';

@Component({
  selector: 'app-posts',
  templateUrl: './posts.component.html',
  styleUrls: ['./posts.component.css']
})
export class PostsComponent implements OnInit {
  pokemons: Pokemon[] = [];
  loading: boolean = true;

  constructor(private rickmortyService: RickmortyService) { }

  ngOnInit(): void {
    this.loadPokemons();
  }

  loadPokemons(): void {
    this.rickmortyService.getMultiplePokemon().subscribe({
      next: (data) => {
        this.pokemons = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error fetching pokemons:', error);
        this.loading = false;
      }
    });
  }

  getTypeNames(types: any[]): string {
    return types.map(t => t.type.name).join(', ');
  }

  getAbilityNames(abilities: any[]): string {
    return abilities.map(a => a.ability.name).join(', ');
  }
}