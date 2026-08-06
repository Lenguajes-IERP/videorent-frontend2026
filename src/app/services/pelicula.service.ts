import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../../environments/environment'; // Import environment
import { Pelicula } from '../domain/pelicula.model';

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

  findMovies(titulo: string = '', genero: string = ''): Observable<Pelicula[]> {
    const params = new HttpParams()
      .set('titulo', titulo ?? '')
      .set('genero', genero ?? '');

    return this.http
      .get<Pelicula[] | null>(this.apiUrl, { params })
      .pipe(map(response => response ?? []));
  }

    // TODO Agregar otros métodos (ej., getPeliculas, getPeliculaById, updatePelicula, deletePelicula)

}