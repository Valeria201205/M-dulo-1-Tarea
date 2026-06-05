import { Component, HostBinding } from '@angular/core';

@Component({
  selector: 'app-lista',
  templateUrl: './lista.component.html'
})
export class ListaComponent {

  @HostBinding('class')
  clase = 'container';

  titulo = 'Lista de Películas';

  peliculas = [
    'Avatar',
    'Titanic',
    'Avengers'
  ];

  agregar(nombre: string) {
    this.peliculas.push(nombre);
  }

}