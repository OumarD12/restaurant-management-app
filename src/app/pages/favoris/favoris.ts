import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { BottomNav } from '../../components/bottom-nav/bottom-nav';

@Component({
  selector: 'app-favoris',
  imports: [RouterModule,BottomNav],
  templateUrl: './favoris.html',
  styleUrl: './favoris.css',
})
export class Favoris {

}
