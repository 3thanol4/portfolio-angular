import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjetService } from '../../../core/services/projet.service';
import { Projet } from '../../../core/models/projet.model';
import { Card } from '../../../shared/components/card/card';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-projet-list',
  standalone: true,
  imports: [CommonModule, RouterLink, Card],
  templateUrl: './projet-list.html',
  styleUrl: './projet-list.css',
})
export class ProjetListComponent {

  projets: Projet[] = [];

  constructor(private projetService: ProjetService) {}

  ngOnInit(): void {
    this.projets = this.projetService.getAll();
  }
}