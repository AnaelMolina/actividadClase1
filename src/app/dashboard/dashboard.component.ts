import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent {
  user: string | null = '';

  constructor(private router: Router) {}

  irClientes() {
    this.router.navigate(['/clientes']);
  }
  irProductos() {
    this.router.navigate(['/productos']); 
  }
  logout() { 
    this.router.navigate(['/login']); 
  }
  
}
