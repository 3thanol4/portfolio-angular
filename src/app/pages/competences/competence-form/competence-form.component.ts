import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CompetenceService } from '../../../core/services/competence.service';
import { Competence } from '../../../core/models/competence.model';
import { Card } from '../../../shared/components/card/card';

@Component({
  selector: 'app-competence-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, Card],
  templateUrl: './competence-form.component.html',
  styleUrl: './competence-form.component.css'
})
export class CompetenceFormComponent implements OnInit {
  competence: Competence = { id: 0, libelle: '', description: '', niveau: ''};
  isEdit = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private competenceService: CompetenceService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      const comp = this.competenceService.getById(+id);
      if (comp) this.competence = { ...comp };
    }
  }

  save() {
    if (this.isEdit) {
      this.competenceService.update(this.competence);
    } else {
      this.competenceService.add(this.competence);
    }
    this.router.navigate(['/admin']);
  }

  cancel() {
    this.router.navigate(['/admin']);
  }
}