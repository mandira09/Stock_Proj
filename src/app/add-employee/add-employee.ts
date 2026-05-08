import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { SystemManagerService } from '../SystemManager-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-employee',
  imports: [FormsModule, CommonModule],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css',
})
export class AddEmployee implements OnInit {

  constructor(
    private service: SystemManagerService,
    private cd: ChangeDetectorRef,private router:Router
  ) {}

  noAdmins: boolean = false;
  Firstname: string = '';
  Lastname: string = '';
  password: string = '';

  role: string = '';
  organizationName: any = null;
  adminUsername: string = '';
  selectedAdminId :string=''
  organizations: any[] = [];
  admins: any[] = [];

  errorMessage: string = '';
  isSuccess: boolean = false;
  successMessage: string = '';

  ngOnInit() {
    this.loadOrganizations();
  }

  clearError() {
    this.errorMessage = '';
  }

  loadOrganizations() {
    this.service.getOrganizations().subscribe({
      next: (data) => {
        this.organizations = data;
        this.cd.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  onOrgChange() {
    this.selectedAdminId = '';
    this.admins = [];
    this.noAdmins = false;

    if (this.role === 'employee' && this.organizationName) {
      this.loadAdmins();
    }
  }

  onRoleChange() {
    this.selectedAdminId = '';

    if (this.role === 'employee' && this.organizationName) {
      this.loadAdmins();
    } else {
      this.admins = [];
    }
  }

  loadAdmins() {
    if (!this.organizationName) return;

    this.service.getAdminsByOrg(this.organizationName.id).subscribe({
      next: (data) => {
        console.log(data)
        this.admins = data;
        this.noAdmins = this.admins.length === 0;
      },
      error: (err) => {
        console.error(err);
        this.noAdmins = true;
      }
    });
  }

  onAdd(form: NgForm) {

    if (form.invalid) {
      this.errorMessage = "Please fill all required fields";
      return;
    }

    if (!this.organizationName) {
      this.errorMessage = "Please select an organization";
      return;
    }

    if (this.role === 'employee' && !this.selectedAdminId) {
      this.errorMessage = "Please select an admin";
      return;
    }

    const userData = {
      firstName: this.Firstname,
      lastName: this.Lastname,
      password: this.password,
     
      role: this.role.toUpperCase(),
      organizationName: this.organizationName.name,
      //adminUsername: this.role === 'employee' ? this.adminUsername : null,
      id : this.role==='employee'? this.selectedAdminId : null
    
    };

    this.service.addUser(userData).subscribe({
      next: (b) => {

        this.successMessage = "Your submission has been stored.";
        this.isSuccess = true;

        form.resetForm();

        this.organizationName = null;
        this.admins = [];
        this.noAdmins = false;
        this.errorMessage = '';
      },
      error: (err) => {
        console.error(err);
        this.isSuccess = false;
        this.errorMessage =
          err?.error?.message || "Something went wrong";

        this.cd.detectChanges(); 
      }
    });
  }
  goBack() {
  this.router.navigate(['/system-manager']);
}
}