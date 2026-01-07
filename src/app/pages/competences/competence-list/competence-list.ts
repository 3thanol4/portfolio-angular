import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CompetenceService } from '../../../core/services/competence.service';
import { Competence } from '../../../core/models/competence.model';
import { Card } from '../../../shared/components/card/card';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-competence-list',
  standalone: true,
  imports: [CommonModule, RouterLink, Card],
  templateUrl: './competence-list.html',
  styleUrl: './competence-list.css',
})
export class CompetenceListComponent  {

  competences: Competence[] = [];

  constructor(private competenceService: CompetenceService) {}

  ngOnInit(): void {
    this.competences = this.competenceService.getAll();
  }
}
