import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('demoangular');
 hobbies = [
  { id: 1, nombre: 'Fútbol' },
  { id: 2, nombre: 'Leer' },
  { id: 3, nombre: 'Programar' },
  { id: 4, nombre: 'Escuchar música' },
  { id: 5, nombre: 'Viajar' }
];
}
