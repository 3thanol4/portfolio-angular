import { Injectable } from '@angular/core';
import { Projet } from '../models/projet.model';

@Injectable({
  providedIn: 'root'
})
export class ProjetService {
  private readonly STORAGE_KEY = 'portfolio_projets';
  private projets: Projet[] = [];

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      this.projets = JSON.parse(stored);
    } else {
      this.projets = [
        {
          id: 1,
          titre: 'Projet JavaFX',
          description: 'Application de gestion de personnes',
          technologies: ['Java', 'JavaFX'],
          image: '/address-app.png',
          lien: ''
        }
      ];
      this.saveToStorage();
    }
  }

  private saveToStorage(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.projets));
  }

  getAll(): Projet[] {
    return this.projets;
  }

  getById(id: number): Projet | undefined {
    return this.projets.find(p => p.id === id);
  }

  add(projet: Omit<Projet, 'id'>): void {
    const newId = this.projets.length > 0 
      ? Math.max(...this.projets.map(p => p.id)) + 1 
      : 1;
    this.projets.push({ ...projet, id: newId });
    this.saveToStorage();
  }

  update(updatedProjet: Projet): void {
    const index = this.projets.findIndex(p => p.id === updatedProjet.id);
    if (index !== -1) {
      this.projets[index] = updatedProjet;
      this.saveToStorage();
    }
  }

  delete(id: number): void {
    this.projets = this.projets.filter(p => p.id !== id);
    this.saveToStorage();
  }
}