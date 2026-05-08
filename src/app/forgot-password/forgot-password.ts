import { ChangeDetectorRef, Component } from '@angular/core';
import { AuthService } from '../auth-service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-forgot-password',
  imports: [CommonModule, FormsModule],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css',
})
export class ForgotPassword {

constructor(private authService: AuthService, private router: Router
  , private cdr: ChangeDetectorRef
){}

  errorMessage: string = '';
  username: any;
  newPassword: any;
  confirmPassword: any;
  successMessage: any;
  
  ForgotPassword() {
    this.errorMessage = '';

    const loginData = {
      username: this.username,
      newPassword: this.newPassword,
      confirmPassword: this.confirmPassword
    };

    this.authService.Forgot(loginData).subscribe({
      next: (res:any) => {
        this.successMessage = res.message;
        console.log(this.successMessage);
        this.router.navigate(['/login']);
      },
      error: (err) =>{
        this.errorMessage = err.error.message;
        console.log(this.errorMessage);
        this.cdr.detectChanges();
      }
    });
}

clearError() {
    this.errorMessage = '';
  }

  GoBackToLogin(){
    this.router.navigate(['/login']);
  }
}
