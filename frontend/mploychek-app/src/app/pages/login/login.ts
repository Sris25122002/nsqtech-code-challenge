import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  userId = '';
  password = '';
  role = '';
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    const data = {
      userId: this.userId,
      password: this.password,
      role: this.role
    };

    this.auth.login(data).subscribe({
      next: (res: any) => {
        this.auth.saveUser(res.user);
        this.router.navigate(['/dashboard']);
      },
      error: () => {
        this.error = 'Invalid login details';
      }
    });
  }
}