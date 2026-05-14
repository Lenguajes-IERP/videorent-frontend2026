import { Component } from '@angular/core';
import * as RouterDirectives from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterDirectives.RouterLink, RouterDirectives.RouterLinkActive],
  templateUrl: './app-header.component.html',
  styleUrl: './app-header.component.css',
})
export class AppHeaderComponent {}
