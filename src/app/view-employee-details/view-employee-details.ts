import { Component,OnInit } from '@angular/core';
import { SystemManagerService } from '../SystemManager-service';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-view-employee-details',
  imports: [CommonModule],
  templateUrl: './view-employee-details.html',
  styleUrl: './view-employee-details.css',
})
export class ViewEmployeeDetails implements OnInit {

  employees: any[] = [];
  username: string = '';

  constructor(private service: SystemManagerService,private cd:ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit() {
    setTimeout(() => {
    this.username = localStorage.getItem('username') || '';
    this.username = this.username.toLowerCase();
    this.username =this.username.charAt(0).toUpperCase() + this.username.slice(1);

    console.log("USERNAME:", this.username);
  });
    this.loadEmployees();

  }

  loadEmployees() {
    this.service.getAllUsers().subscribe({
      next: (data) => {
        this.employees = data;
        this.cd.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  goDashboard() {
    this.router.navigate(['/system-manager']);
  }

    goToViewOrganizationDetails(){
    this.router.navigate(['/sys-man/view-org']);
  }
  
  goToAdminDetails(){
    this.router.navigate(['/sys-man/view-ad']);
  }
}
