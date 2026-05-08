import { Component,OnInit } from '@angular/core';
import { SystemManagerService } from '../SystemManager-service';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { Route, Router } from '@angular/router';
@Component({
  selector: 'app-view-admin-details',
  imports: [CommonModule],
  templateUrl: './view-admin-details.html',
  styleUrl: './view-admin-details.css',
})
export class ViewAdminDetails implements OnInit{
   admins: any[] = [];
  username: string = '';

  constructor(private service: SystemManagerService, private cd: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit() {
    setTimeout(() => {
    this.username = localStorage.getItem('username') || '';
    this.username = this.username.toLowerCase();
    this.username =this.username.charAt(0).toUpperCase() + this.username.slice(1);

    console.log("USERNAME:", this.username);
  });
    this.loadAdmins();
  }

  loadAdmins() {
   this.service.getAllAdmin().subscribe({
    next: (data) => {
      console.log("ADMIN LIST:", data);
      this.admins = data;
      this.cd.detectChanges();
    }
  });
  }

  goToDashboard() {
    this.router.navigate(['/system-manager']);
  }

  goToViewEmployeeDetails(){
     this.router.navigate(['/sys-man/view-emp']);
  }

  goToViewOrganizationDetails(){
    this.router.navigate(['/sys-man/view-org']);
  }
}
