import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { SystemManagerService } from '../SystemManager-service';
import { ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-organization',
  imports: [FormsModule, CommonModule],
  templateUrl: './add-organization.html',
  styleUrl: './add-organization.css',
})
export class AddOrganization {
 

  constructor(
    private router: Router,
    private SysService: SystemManagerService,
    private cd: ChangeDetectorRef
  ) {}

  name = '';
  code = '';

  searchText = '';

  isSearchMode = false;
  showDropdown = false;
  sectorError = false;

  successMessage = '';
  errorMessage = '';
  isSuccess = false;

  sectors = [
    'Information Technology',
    'Banking',
    'Pharmaceutical',
    'Automobile',
    'Healthcare',
    'Education',
    'Finance'
  ];

  filteredSectors = [...this.sectors];

  openDropdown() {
    this.filteredSectors = [...this.sectors];
    this.showDropdown = true;
  }

  enableSearch(event: Event) {
  event.stopPropagation();
  this.isSearchMode = true;
  this.showDropdown = true;
}

  onInputChange() {
    if (!this.isSearchMode) return;

    this.filteredSectors = this.sectors.filter(sector =>
      sector.toLowerCase().includes(this.searchText.toLowerCase())
    );

    // validation
    const match = this.sectors.find(
      s => s.toLowerCase() === this.searchText.toLowerCase()
    );

    this.sectorError = this.searchText !== '' && !match;
  }

  selectSector(sector: string) {
    this.searchText = sector;
    this.code = sector;
    this.showDropdown = false;
    this.isSearchMode = false;
    this.sectorError = false;
  }

  handleBlur() {
    setTimeout(() => {
      this.validateSector();
      this.showDropdown = false;
    }, 200);
  }

  validateSector() {
    const match = this.sectors.find(
      s => s.toLowerCase() === this.searchText.toLowerCase()
    );

    if (!match && this.searchText !== '') {
      this.sectorError = true;
      this.code = '';
    } else {
      this.sectorError = false;
      this.code = match || '';
    }
  }

  onAdd(form: NgForm) {
    this.isSuccess = false;
    this.errorMessage = '';

    if (form.invalid || this.sectorError) {
      this.errorMessage = "Please fill all required fields correctly";
      return;
    }

    const orgData = {
      name: this.name,
      code: this.code
    };

    this.SysService.addOrganization(orgData).subscribe({
      next: () => {
        this.successMessage = "Organization added successfully";
        this.isSuccess = true;
        form.resetForm();
      },
      error: (err) => {
        this.errorMessage =
          err?.error?.message || "Something went wrong";
        this.cd.detectChanges();
      }
    });
  }

  goBack() {
    this.router.navigate(['/system-manager']);
  }

  clearError() {
    this.errorMessage = '';
  }
}