import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { ItemsComponent } from './components/items/items';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, ItemsComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: true,
})
export class App {}
