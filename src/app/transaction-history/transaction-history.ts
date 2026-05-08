import { ChangeDetectorRef, Component } from '@angular/core';
import { EmployeeService } from '../employee-service';
import { OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-transaction-history',
  imports: [FormsModule,CommonModule],
  templateUrl: './transaction-history.html',
  styleUrl: './transaction-history.css',
})
export class TransactionHistory implements OnInit {

  transactions: any[] = [];
  errorMessage: string = '';

  constructor(private empService: EmployeeService, private cdr : ChangeDetectorRef) {}

  ngOnInit() {
    this.fetchTransactions();
  }

  fetchTransactions() {
    this.empService.getTransactions().subscribe({
      next: (data: any) => {
        console.log("TRANSACTIONS:", data);
        this.transactions = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = err.error.message;
      }
    });
  }



}
