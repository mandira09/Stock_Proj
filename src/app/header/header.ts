import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {

  username: string = '';
  title: string = 'Equity Award Tracker';
  showMenu = false;

  constructor(public router: Router,private cd:ChangeDetectorRef) {}

  ngOnInit() {


    this.username = localStorage.getItem('username') || '';
    this.username = this.username.toLowerCase();
    this.username =this.username.charAt(0).toUpperCase() + this.username.slice(1);
    this.cd.detectChanges();


    // this.router.events
    //   .pipe(filter(event => event instanceof NavigationEnd))
    //   .subscribe(() => {
    //     this.setTitle();
    //   });
  }


  // setTitle() {
  //   const url = this.router.url;

  //   if (url.includes('/employee')) {
  //     this.title = 'Employee ';
  //   }
  //   else if (url.includes('/admin')) {
  //     this.title = 'Admin ';
  //   } 
  //   else if (url.includes('/system-manager' )) {
  //     this.title = 'System Manager ';
  //   }
  //   else if (url.includes('/sys-man/view-org' )) {
  //     this.title = 'System Manager';
  //   }
  //   else if (url.includes('/sys-man/view-emp' )) {
  //     this.title = 'System Manager';
  //   }
  //   else if (url.includes('/sys-man/view-ad' )) {
  //     this.title = 'System Manager';
  //   }
  //   else if (url.includes('/sys-man/add-emp')) {
  //     this.title = 'System Manager';
  //   }
  //   else if (url.includes('/sys-man/add-org')) {
  //     this.title = 'System Manager';
  //   }
  //   else if(url.includes('/login')){
  //     this.title = 'Equity Award Tracker';
  //   }

  //   else {
  //     this.title = 'Equity Award Tracker';
  //   }
  // }

  

  isAdminPage() {
    return this.router.url === '/admin';
  }

  isSystemPage() {
    return this.router.url === '/system-manager';
  }

  isEmployeePage() {
    return this.router.url === '/employee';
  }

  isStockPage() {
    return this.router.url === '/employee/stocks';
  }

  isTransactionPage() {
    return this.router.url === '/employee/transactions';
  }

  isSubPage() {
    return (
      this.router.url === '/admin/create-stock' ||
      this.router.url === '/admin/manage-stock'
    );
  }

  isSuPage() {
    return (
      this.router.url === '/sys-man/add-org' ||
      this.router.url === '/sys-man/add-emp' ||
      this.router.url === '/sys-man/view-org' ||
      this.router.url === '/sys-man/view-emp' ||
      this.router.url === '/sys-man/view-ad'
    );
  }

 isLoginPage(){
   return this.router.url==='/login';
 }

  goDashboard() {
    this.router.navigate(['/admin']);
  }

  
  goPortfolio() {
    this.router.navigate(['/employee']);
  }

  goStocks() {
    this.router.navigate(['/employee/stocks']);
  }

  goTransactions() {
    this.router.navigate(['/employee/transactions']);
  }

  toggleMenu() {
    this.showMenu = !this.showMenu;
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/']);
  }

  AddStocks() {
    this.router.navigate(['/admin/create-stock']);
  }

  ManageStocks() {
    this.router.navigate(['/admin/manage-stock']);
  }
}