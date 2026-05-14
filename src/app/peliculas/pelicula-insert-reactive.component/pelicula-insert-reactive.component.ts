import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Genero } from '../../domain/genero.model';
import { PeliculaService } from '../../services/pelicula.service';
import { ActorService } from '../../services/actor.service';
import { GeneroService } from '../../services/genero.service';
import { Actor } from '../../domain/actor.doman';

@Component({
  selector: 'app-pelicula-insert-reactive.component',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './pelicula-insert-reactive.component.html',
  styleUrl: './pelicula-insert-reactive.component.css',
})
export class PeliculaInsertReactiveComponent implements OnInit{
  // Referencia al elemento HTML nativo <select>
  @ViewChild('actorSelect') actorSelectRef!: ElementRef<HTMLSelectElement>;
  peliculaForm!:FormGroup;
  generos: Genero[] = [];
  actoresDisponibles: Actor[] = [];
  actoresPelicula: Actor[] = [];
  selectedActorId: number | undefined;

  constructor(private fb:FormBuilder,
    private peliculaService:PeliculaService,
    private actorService:ActorService,
    private generoService:GeneroService
  ){

  }
  ngOnInit(): void {
    this.peliculaForm = this.fb.group({
      titulo: ['', Validators.required],
      subtitulada: [false],
      estreno: [false],
      genero: [null, Validators.required], // Usa un null para inicializar
      actores: [[],Validators.required] // arreglo vacío de actores de la película
    });

    this.loadGeneros();
    this.loadActores();
    
  }
  loadGeneros() {
    this.generoService.generos.subscribe({
      next: (data) => this.generos = data,
      error: (error) => console.error('Error loading generos:', error)
    });
    //console.log("generos", this.generos);
  }

  loadActores() {
    this.actorService.actores.subscribe({
      next: (data) => this.actoresDisponibles = data,
      error: (error) => console.error('Error loading actores:', error)
    });
  }

  onSubmit() {
    if (this.peliculaForm.valid) {
      console.log('Form Submitted! Data:', this.toJson());
      this.peliculaService.guardarPelicula(this.toJson()).subscribe({
        next: (response) => console.log('Pelicula saved:', response),
        error: (error) => console.error('Error saving pelicula:', error)
      });
    } else {
      console.log('Form is invalid');
    }
  }
   
  toJson(): Object {
    console.log(this.peliculaForm.value.genero.id);
    const formValue = this.peliculaForm.value;
    let actores: { actorId: number }[] = [];
    actores = formValue.actores.map((actor: { id: number }) => 
          ({
               actorId: actor.id
           }));
    // retorno del objeto construido directamente   
    return {
        titulo: formValue.titulo, 
        subtitulada: formValue.subtitulada,
        estreno: formValue.estreno,
        genero: {
            generoId: formValue.genero
        },
        actores
    };
    
 }

  onActorSelectionChange(event: Event): void {
    // Target the select element and get its value
    const selectElement = event.target as HTMLSelectElement;
    // When using [ngValue], the selected value might be accessed like this,
    this.selectedActorId  = parseInt(selectElement.value);
    console.log('Selected ID on change:', this.selectedActorId);
  }

  addActor() {
    if (this.selectedActorId) {
      const actorEncontrado = this.actoresDisponibles.find(actor => actor.id === Number(this.selectedActorId));
      if (actorEncontrado && !this.actoresPelicula.includes(actorEncontrado)) {
        this.actoresPelicula.push(actorEncontrado);
        // Eliminar el actor de la lista de disponibles para evitar duplicados
        this.actoresDisponibles = this.actoresDisponibles.filter(actor => actor.id !== actorEncontrado.id);
        this.peliculaForm.get('actores')?.setValue(this.actoresPelicula); // actualizar el formulario con los actores seleccionados
        // Limpiar el select después de agregar
        console.log('id actual:', this.actorSelectRef.nativeElement.value);
        this.actorSelectRef.nativeElement.selectedIndex = 0;
      }
    }
  }
  removeActor(actorIdToRemove?: number) {
    
    const currentActors = this.peliculaForm.get('actores')?.value as Actor[];
    const updatedActors = currentActors.filter(actor => actor.id !== actorIdToRemove);
    this.actoresPelicula = this.actoresPelicula.filter(actor => actor.id !== actorIdToRemove)
    this.peliculaForm.get('actores')?.setValue(updatedActors);
  }
}

