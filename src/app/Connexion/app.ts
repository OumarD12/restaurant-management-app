import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('peter_dinetech');
  nombre : number = 2;
  
  augmenter()  : void {
    this.nombre++;
    alert(`${this.nombre - 1} -> ${this.nombre}`);
  }
}
