import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; 
import { Router } from '@angular/router';
import { CompetenceService } from '../../core/services/competence.service';
import { ProjetService } from '../../core/services/projet.service';
import { UserService } from '../../core/services/user.service';
import { Competence } from '../../core/models/competence.model';
import { Projet } from '../../core/models/projet.model';
import { Card } from '../../shared/components/card/card';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, RouterModule, Card],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent implements OnInit {
  competences: Competence[] = [];
  projets: Projet[] = [];

  constructor(
    private competenceService: CompetenceService,
    private projetService: ProjetService,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.competences = this.competenceService.getAll();
    this.projets = this.projetService.getAll();
  }

  supprimerCompetence(id: number): void {
    if (confirm('Supprimer cette compétence ?')) {
      this.competenceService.delete(id);
      this.loadData();
    }
  }

  supprimerProjet(id: number): void {
    if (confirm('Supprimer ce projet ?')) {
      this.projetService.delete(id);
      this.loadData();
    }
  }

  deconnexion(): void {
    this.userService.logout();
    this.router.navigate(['/login']);
  }
}