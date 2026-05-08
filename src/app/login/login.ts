import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth-service';
import { CommonModule } from '@angular/common';
import { jwtDecode } from 'jwt-decode';
import { ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  constructor(private router: Router, private authService: AuthService, private cd: ChangeDetectorRef) { }
  errorMessage: string = '';
  username: string = '';
  password: string = '';


  login() {
    this.errorMessage = '';

    const loginData = {
      username: this.username,
      password: this.password
    };

    this.authService.login(loginData).subscribe({
      next: (res:any) => {
        

        const token = res.token;
        localStorage.setItem('token', token);

        const decoded: any = jwtDecode(token);
        console.log("DECODED TOKEN:", decoded);

        const role = decoded.role;
        localStorage.setItem('username', decoded.firstName);
        localStorage.setItem('role', role);

        if (role === 'ADMIN') {
          this.router.navigate(['/admin']);
        } else if (role === 'EMPLOYEE') {
          this.router.navigate(['/employee']);
        } else if (role === 'ESM') {
          this.router.navigate(['/system-manager']);
        }
      },
      error: (err) => {

        this.errorMessage = err.error.message;
        console.log(this.errorMessage)

        this.cd.detectChanges();
      }
    });

  }
  clearError() {
    this.errorMessage = '';
  }

  ForgotPassword(){
    this.router.navigate(['/ForgotPassword']);
  }
}

