import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment'; // Import environment

@Injectable({
  providedIn: 'root'
})
export class PeliculaService {

  private apiUrl = `${environment.API_URL}peliculas`; // Use environment variable for API URL

  constructor(private http: HttpClient) { }

  // Method to save a new pelicula
  guardarPelicula(pelicula: any): Observable<any> { // Usar 'any' o la interface Pelicula
    return this.http.post<any>(this.apiUrl, pelicula);
  }

  // Agregar otros métodos (ej., getPeliculas, getPeliculaById, updatePelicula, deletePelicula)

}