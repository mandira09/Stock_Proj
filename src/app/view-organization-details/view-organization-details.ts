import { Component } from '@angular/core';
import { SystemManagerService } from '../SystemManager-service';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-view-organization-details',
  imports: [CommonModule],
  templateUrl: './view-organization-details.html',
  styleUrl: './view-organization-details.css',
})
export class ViewOrganizationDetails {
  organizations: any[] = [];
  username: string = '';

  constructor(private service: SystemManagerService,private cd: ChangeDetectorRef,
    private router : Router
  ) {}

  ngOnInit() {
    setTimeout(() => {
    this.username = localStorage.getItem('username') || '';
    this.username = this.username.toLowerCase();
    this.username =this.username.charAt(0).toUpperCase() + this.username.slice(1);

    console.log("USERNAME:", this.username);
  });
    this.loadOrganizations();
  }

  loadOrganizations() {
    this.service.getOrganizations().subscribe({
      next: (data) => {
        this.organizations = data,
        this.cd.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  goToDashboard() {
    this.router.navigate(['/system-manager']);
  }

  goToViewEmployeeDetails(){
     this.router.navigate(['/sys-man/view-emp']);
  }

  goToAdminDetails(){
    this.router.navigate(['/sys-man/view-ad']);
  }
  
}

