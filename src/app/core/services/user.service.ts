import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UserService {

  private role: 'admin' | 'simple' = 'simple';

  constructor() {
    const saved = sessionStorage.getItem('role');
    if (saved === 'admin' || saved === 'simple') {
      this.role = saved;
    }
  }

  setRole(role: 'admin' | 'simple') {
    this.role = role;
    sessionStorage.setItem('role', role);
  }

  getRole() {
    return this.role;
  }

  logout() {
    this.role = 'simple';
    sessionStorage.removeItem('role');
  }
}
