import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../core/services/user.service';
import { CommonModule } from '@angular/common';
import { Card } from '../../shared/components/card/card';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, Card],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  role: 'admin' | 'simple' = 'simple';
  password = '';
  errorMessage = '';

  private readonly ADMIN_PASSWORD = 'admin';

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  connect(): void {
    this.errorMessage = '';

    if (this.role === 'admin') {
      if (this.password === this.ADMIN_PASSWORD) {
        this.userService.setRole('admin');
        this.router.navigate(['/admin']);
      } else {
        this.errorMessage = 'Mot de passe incorrect';
      }
    } else {
      this.userService.setRole('simple');
      this.router.navigate(['/home']);
    }
  }
}
