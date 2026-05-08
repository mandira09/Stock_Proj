import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { SystemManagerService } from '../SystemManager-service';
import { ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-system-manager',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './system-manager.html',
  styleUrls: ['./system-manager.css'],
})


export class SystemManager implements OnInit {
  username: string = '';
  orgCount: number = 0;
  admincount: number = 0;
  employeecount: number = 0;
  constructor(private service: SystemManagerService,
    private cd: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit() {
  setTimeout(() => {
    this.username = localStorage.getItem('username') || '';
    this.username = this.username.toLowerCase();
    this.username =this.username.charAt(0).toUpperCase() + this.username.slice(1);

    console.log("USERNAME:", this.username);
  });
  this.loadData();
}

  loadData() {
    this.service.getOrganizations().subscribe({
      next: (orgs) => {
        this.orgCount = orgs.length;
        this.cd.detectChanges();
      },
      error: (err) => console.error(err)
    });
    this.service.getAllUsers().subscribe({
       next: (res) => {
        this.employeecount = res.length;
        this.cd.detectChanges();
      },
      error: (err) => console.error(err)
    });

 this.service.getAllAdmin().subscribe({
       next: (res) => {
        this.admincount = res.length;
        this.cd.detectChanges();
        console.log(this.admincount);
      },
      error: (err) => console.error(err)
    });
  }

     goToViewOrganizationDetails(){
    this.router.navigate(['/sys-man/view-org']);
  }
  
  goToAdminDetails(){
    this.router.navigate(['/sys-man/view-ad']);
  }

  goToViewEmployeeDetails(){
     this.router.navigate(['/sys-man/view-emp']);
  }


  }

 