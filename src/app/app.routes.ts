import { Routes } from '@angular/router';
import { PeliculaInsertComponent } from './peliculas/pelicula-insert.component/pelicula-insert.component';
import { PeliculaInsertReactiveComponent } from './peliculas/pelicula-insert-reactive.component/pelicula-insert-reactive.component';
import { PeliculaListComponent } from './peliculas/pelicula-list.component/pelicula-list.component';
import { PeliculaSearchComponent } from './peliculas/pelicula-search.component/pelicula-search.component';
export const routes: Routes = [
    { path: 'insertar-pelicula', component:  PeliculaInsertComponent},
    { path: 'insertar-pelicula-reactive', component: PeliculaInsertReactiveComponent },
    { path: 'peliculas', component: PeliculaListComponent },
    { path: 'buscar-pelicula', component: PeliculaSearchComponent },
];
