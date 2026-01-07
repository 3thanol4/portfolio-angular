import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Card } from '../../shared/components/card/card';

@Component({
  selector: 'app-home',
  imports: [CommonModule,  Card],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
