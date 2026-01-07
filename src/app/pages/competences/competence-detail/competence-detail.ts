import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CompetenceService } from '../../../core/services/competence.service';
import { Card } from '../../../shared/components/card/card';
import { Competence } from '../../../core/models/competence.model';

@Component({
  selector: 'app-competence-detail',
  imports: [CommonModule, RouterLink, Card],
  templateUrl: './competence-detail.html',
  styleUrl: './competence-detail.css',
})
export class CompetenceDetail {

  competence?: Competence;

  constructor(
    private route: ActivatedRoute,
    private competenceService: CompetenceService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.competence = this.competenceService.getById(id);
  }
}
