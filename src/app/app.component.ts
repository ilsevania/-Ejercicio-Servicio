import { Component } from '@angular/core';
import { PokemonComponent } from './pokemon/pokemon.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PokemonComponent], // 👈 aquí importamos el componente hijo
  template: `<app-pokemon></app-pokemon>` // 👈 lo usamos aquí
})
export class AppComponent {}
