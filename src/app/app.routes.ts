import { Routes } from '@angular/router';

// Pages publiques
import { Home } from './pages/home/home';
import { CompetenceListComponent } from './pages/competences/competence-list/competence-list';
import { ProjetListComponent } from './pages/projets/projet-list/projet-list';
import { CompetenceDetail } from './pages/competences/competence-detail/competence-detail';
import { ProjetDetail } from './pages/projets/projet-detail/projet-detail';
import { CompetenceFormComponent } from './pages/competences/competence-form/competence-form.component';
import { ProjetFormComponent } from './pages/projets/projet-form/projet-form.component';
// Nouvelles pages : login et admin
import { LoginComponent } from './pages/login/login.component';
import { AdminComponent } from './pages/admin/admin.component';

export const routes: Routes = [
  // Page de démarrage : login obligatoire
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },

  // Page admin (accessible seulement après connexion en mode admin)
  { path: 'admin', component: AdminComponent },
// routes pour les formulaires d'ajout et de modification
  { path: 'competences/add', component: CompetenceFormComponent },
  { path: 'competences/edit/:id', component: CompetenceFormComponent },
  { path: 'projets/add', component: ProjetFormComponent },
  { path: 'projets/edit/:id', component: ProjetFormComponent },

  // Pages publiques (consultation pour tout le monde)
  { path: 'home', component: Home },
  { path: 'competences', component: CompetenceListComponent },
  { path: 'projets', component: ProjetListComponent },
  { path: 'competences/:id', component: CompetenceDetail },
  { path: 'projets/:id', component: ProjetDetail },

  // Si URL inconnue → retour au login
  { path: '**', redirectTo: '/login' }
];