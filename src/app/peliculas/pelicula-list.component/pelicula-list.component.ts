import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Genero } from '../../domain/genero.model';

interface PeliculaCard {
  id: number;
  titulo: string;
  anio: number;
  genero: string;
  director: string;
  sinopsis: string;
  color: string;
  seleccionada: boolean;
}

@Component({
  selector: 'app-pelicula-list',
  imports: [CommonModule],
  templateUrl: './pelicula-list.component.html',
  styleUrl: './pelicula-list.component.css',
})
export class PeliculaListComponent {
  peliculas: PeliculaCard[] = [
    {
      id: 1,
      titulo: 'El Padrino',
      anio: 1972,
      genero: 'Drama',
      director: 'Francis Ford Coppola',
      sinopsis: 'La historia de la familia Corleone, una de las más poderosas de la mafia de Nueva York.',
      color: '#8B0000',
      seleccionada: false,
    },
    {
      id: 2,
      titulo: 'Pulp Fiction',
      anio: 1994,
      genero: 'Crimen',
      director: 'Quentin Tarantino',
      sinopsis: 'Historias entrelazadas de criminales en Los Ángeles contadas de forma no lineal.',
      color: '#1a1a2e',
      seleccionada: false,
    },
    {
      id: 3,
      titulo: 'Interestelar',
      anio: 2014,
      genero: 'Ciencia ficción',
      director: 'Christopher Nolan',
      sinopsis: 'Un grupo de astronautas viaja a través de un agujero de gusano en busca de un nuevo hogar para la humanidad.',
      color: '#0d0d2b',
      seleccionada: false,
    },
    {
      id: 4,
      titulo: 'El Señor de los Anillos',
      anio: 2001,
      genero: 'Fantasía',
      director: 'Peter Jackson',
      sinopsis: 'Un hobbit emprende un épico viaje para destruir el Anillo Único y salvar la Tierra Media.',
      color: '#2d4a22',
      seleccionada: false,
    },
    {
      id: 5,
      titulo: 'Matrix',
      anio: 1999,
      genero: 'Ciencia ficción',
      director: 'Las Hermanas Wachowski',
      sinopsis: 'Un hacker descubre que la realidad que conoce es una simulación creada por máquinas.',
      color: '#003300',
      seleccionada: false,
    },
    {
      id: 6,
      titulo: 'El Club de la Pelea',
      anio: 1999,
      genero: 'Drama',
      director: 'David Fincher',
      sinopsis: 'Un hombre insomne y un vendedor de jabón fundan un club de pelea clandestino.',
      color: '#4a0000',
      seleccionada: false,
    },
  ];

  get peliculasSeleccionadas(): PeliculaCard[] {
    return this.peliculas.filter(p => p.seleccionada);
  }

  toggleSeleccion(pelicula: PeliculaCard): void {
    pelicula.seleccionada = !pelicula.seleccionada;
  }

  deseleccionarTodas(): void {
    this.peliculas.forEach(p => (p.seleccionada = false));
  }
}
