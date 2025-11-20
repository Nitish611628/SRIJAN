import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-container">
      <h1>Car Rental Login</h1>
      <form (ngSubmit)="login()">
        <input type="text" [(ngModel)]="username" name="username" placeholder="Username" required>
        <input type="password" [(ngModel)]="password" name="password" placeholder="Password" required>
        <button type="submit">Login</button>
      </form>
      <p class="note">Use any username/password to continue</p>
    </div>
  `,
  styles: [`
    .login-container {
      display: flex; flex-direction: column; align-items: center;
      justify-content: center; height: 100vh; background: #f3f4f6;
    }
    input {
      display: block; width: 250px; margin: 10px 0; padding: 10px;
      border: 1px solid #ccc; border-radius: 6px;
    }
    button {
      width: 250px; padding: 10px; border: none; border-radius: 6px;
      background-color: #007bff; color: white; font-weight: bold; cursor: pointer;
    }
    button:hover { background-color: #0056b3; }
    .note { color: gray; font-size: 0.9em; margin-top: 10px; }
  `]
})
export class LoginComponent {
  username = '';
  password = '';

  constructor(private router: Router) {}

  login() {
    if (this.username && this.password) {
      this.router.navigate(['/dashboard']);
    } else {
      alert('Please enter valid credentials');
    }
  }
}
