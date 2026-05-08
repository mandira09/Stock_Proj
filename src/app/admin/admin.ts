import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { StockService } from '../stockservice';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin implements OnInit {

  employees: any[] = [];
  title: string = '';
  messageType: string = ''; 
  username: string = '';
  messageTimer: any; 

  constructor(private service: StockService, private cd: ChangeDetectorRef) {}

  ngOnInit() {

    setTimeout(() => {
      this.username = localStorage.getItem('username') || '';
      this.username = this.username.toLowerCase();
      this.username = this.username.charAt(0).toUpperCase() + this.username.slice(1);
    });

    this.loadEmployees();
  }
  loadEmployees() {
    this.service.getEmployeesUnderAdmin().subscribe({
      next: (data) => {
        console.log("EMPLOYEES:", data);
        this.employees = data;
        this.cd.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  showMessage(msg: string, type: string) {

    this.title = msg;
    this.messageType = type;

    if (this.messageTimer) {
      clearTimeout(this.messageTimer);
    }
    this.messageTimer = setTimeout(() => {
      this.title = '';
      this.messageType = '';
      this.cd.detectChanges();
    }, 2000);
  }

  setPermission(emp: any, type: string) {

    if (!emp.active) return; 

    if (type === 'BUY') {

      this.service.updateBuy(emp.id).subscribe();
      emp.canBuyStocks = !emp.canBuyStocks;

      if (emp.canBuyStocks) {
        this.showMessage(`Buy enabled for ${emp.username}`, "success");
      } else {
        this.showMessage(`Buy disabled for ${emp.username}`, "error");
      }
    }

    else {

      this.service.updateSell(emp.id).subscribe();
      emp.canSellStocks = !emp.canSellStocks;

      if (emp.canSellStocks) {
        this.showMessage(`Sell enabled for ${emp.username}`, "success");
      } else {
        this.showMessage(`Sell disabled for ${emp.username}`, "error");
      }
    }
  }

  updateStatus(emp: any) {
    this.service.updateStatus(emp.id).subscribe({
      next: () => {
        

        this.cd.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }
}