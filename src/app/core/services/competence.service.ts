import { Injectable } from '@angular/core';
import { Competence } from '../models/competence.model';

@Injectable({
  providedIn: 'root'
})
export class CompetenceService {
  private readonly STORAGE_KEY = 'portfolio_competences';
  private competences: Competence[] = [];

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      this.competences = JSON.parse(stored);
    } else {
      // Données initiales par défaut (seulement la première fois)
      this.competences = [
        {
          id: 1,
          libelle: 'Angular',
          description: 'Framework frontend',
          niveau: 'Intermédiaire',
        },
        {
          id: 2,
          libelle: 'Java',
          description: 'Langage backend',
          niveau: 'Intermédiaire',
        },
        {
          id: 3,
          libelle: 'Html',
          description: 'Langage de balisage',
          niveau: 'intermédiaire',
        },
        {
          id: 4,
          libelle: 'Css',
          description: 'Feuilles de style',
          niveau: 'intermédiaire',
        },
        {
          id: 5,
          libelle: 'Javascript',
          description: 'Langage de backend & frontend',
          niveau: 'intermédiaire',
        },
        {
          id: 6,
          libelle: 'php',
          description: 'langage coté serveur',
          niveau: 'intermédiaire',
        },
        {
          id: 7,
          libelle: 'SQL',
          description: 'Langage de gestion de base de données',
          niveau: 'intermédiaire',
        },
      ];
      this.saveToStorage();
    }
  }

  // Sauvegarde dans localStorage
  private saveToStorage(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.competences));
  }

  getAll(): Competence[] {
    return this.competences;
  }

  getById(id: number): Competence | undefined {
    return this.competences.find(c => c.id === id);
  }

  // Ajouter une nouvelle compétence
  add(competence: Omit<Competence, 'id'>): void {
    const newId = this.competences.length > 0 
      ? Math.max(...this.competences.map(c => c.id)) + 1 
      : 1;
    this.competences.push({ ...competence, id: newId });
    this.saveToStorage();
  }

  // Mettre à jour une compétence existante
  update(updatedCompetence: Competence): void {
    const index = this.competences.findIndex(c => c.id === updatedCompetence.id);
    if (index !== -1) {
      this.competences[index] = updatedCompetence;
      this.saveToStorage();
    }
  }

  // Supprimer une compétence
  delete(id: number): void {
    this.competences = this.competences.filter(c => c.id !== id);
    this.saveToStorage();
  }
}