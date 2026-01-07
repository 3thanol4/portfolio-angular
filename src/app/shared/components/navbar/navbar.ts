import { Component } from '@angular/core';
import {Router, RouterLink } from '@angular/router';
import { UserService } from '../../../core/services/user.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  constructor(
    public userService: UserService,
    private router: Router

  ) {}

  // Détecte si on est sur la page login
  isLoginPage(): boolean {
    return this.router.url === '/login';
  }
}
