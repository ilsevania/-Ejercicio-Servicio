import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TestApiService } from '../service/test-api.service';

@Component({
  selector: 'app-pokemon',
  standalone: true, // 👈 importante
  imports: [CommonModule], // 👈 para *ngIf, pipes, etc.
  templateUrl: './pokemon.component.html',
  styleUrls: ['./pokemon.component.css']
})
export class PokemonComponent implements OnInit {
  pokemone: any = {};

  constructor(private api: TestApiService) {}

  ngOnInit(): void {
    this.searchPokemon();
  }

  searchPokemon(): void {
    this.api.consultapokemon('charmander').subscribe({
      next: (infoPoke: any) => {
        this.pokemone = infoPoke;
      }
    });
  }
}
