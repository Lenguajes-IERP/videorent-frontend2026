import { Component, inject } from '@angular/core';
import { Genero } from '../../domain/genero.model';
import { GeneroService } from '../../services/genero.service';
import { CommonModule } from '@angular/common';
import { ActorService } from '../../services/actor.service';

// para conectar un elemento form (<select>, <input>, etc) con una property en el componente
// When the user changes the value in the form element, the component's property updates, and vice versa
import { FormsModule } from '@angular/forms';  // incluirlo en los imports
import { Actor } from '../../domain/actor.doman';

@Component({
  selector: 'app-pelicula-insert.component',
  imports: [CommonModule, FormsModule],
  templateUrl: './pelicula-insert.component.html',
  styleUrl: './pelicula-insert.component.css',
})
export class PeliculaInsertComponent {
  private readonly generoService = inject(GeneroService); // inyección de GeneroService
  private readonly actorService = inject(ActorService); // inyección de ActorService

  generos = this.generoService.generos; // suscripción reactiva a los géneros
  actores = this.actorService.actores; // suscripción reactiva a los actores

  idActorSeleccionado: number | undefined; // ID del actor por agregar (SELECT)
  actoresDisponibles: Actor[] = []; // lista de actores disponibles para agregar a la película
  actoresPelicula: Actor[] = []; // lista de actores asociados a la película
  constructor(){
    // Inicializar la lista de actores disponibles con los actores obtenidos del servicio
    this.actores.subscribe(actores => {
      this.actoresDisponibles = actores;
    });
    this.actoresDisponibles.forEach(actor => 
      console.log(`Actor disponible: ${actor.nombre} ${actor.apellidos}`));
  }
  ngOnInit(): void {
    
  }
  agregarActor(): void {
    if (this.idActorSeleccionado) {
      const actorEncontrado = this.actoresDisponibles.find(actor => actor.id === Number(this.idActorSeleccionado));
      if (actorEncontrado && !this.actoresPelicula.includes(actorEncontrado)) {
        this.actoresPelicula.push(actorEncontrado);
        // Eliminar el actor de la lista de disponibles para evitar duplicados
        this.actoresDisponibles = this.actoresDisponibles.filter(actor => actor.id !== actorEncontrado.id);
      }
    }
 }// agregarActor
 removerActor(actor: Actor): void {
    // Eliminar el actor de la película
    this.actoresPelicula = this.actoresPelicula.filter(a => a.id !== actor.id);
    // Agregar el actor de nuevo a la lista de disponibles
    this.actoresDisponibles.push(actor);
  }
}
