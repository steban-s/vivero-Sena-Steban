import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Vivero} from './vivero/vivero';

@Component({
  imports: [RouterOutlet, Vivero],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('vivero_Steban');
}
