import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProjetService } from '../../../core/services/projet.service';
import { Card } from '../../../shared/components/card/card';
import { Projet } from '../../../core/models/projet.model';

@Component({
  selector: 'app-projet-detail',
  imports: [CommonModule, RouterLink, Card],
  templateUrl: './projet-detail.html',
  styleUrl: './projet-detail.css',
})
export class ProjetDetail {

  projet?: Projet;

  constructor(
    private route: ActivatedRoute,
    private ProjetService: ProjetService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.projet = this.ProjetService.getById(id);
  }
}