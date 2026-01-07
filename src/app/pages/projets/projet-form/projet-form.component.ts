import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProjetService } from '../../../core/services/projet.service';
import { Projet } from '../../../core/models/projet.model';
import { Card } from '../../../shared/components/card/card';

@Component({
  selector: 'app-projet-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, Card],
  templateUrl: './projet-form.component.html',
  styleUrl: './projet-form.component.css'
})
export class ProjetFormComponent implements OnInit {
  projet: Projet = {
    id: 0,
    titre: '',
    description: '',
    technologies: [],
    image: '',
    lien: ''
  };
  isEdit = false;
  techInput = ''; // Pour ajouter une technologie à la fois

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private projetService: ProjetService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      const p = this.projetService.getById(+id);
      if (p) {
        this.projet = { ...p };
      }
    }
  }

  // Ajouter une technologie à la liste
  addTechnology() {
    if (this.techInput.trim()) {
      this.projet.technologies.push(this.techInput.trim());
      this.techInput = '';
    }
  }

  // Supprimer une technologie de la liste
  removeTechnology(index: number) {
    this.projet.technologies.splice(index, 1);
  }

  // Sauvegarder (ajout ou modification)
  save() {
    if (this.isEdit) {
      this.projetService.update(this.projet);
    } else {
      this.projetService.add(this.projet);
    }
    this.router.navigate(['/admin']);
  }

  cancel() {
    this.router.navigate(['/admin']);
  }
}