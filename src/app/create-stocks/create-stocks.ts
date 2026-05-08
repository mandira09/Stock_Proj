import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { StockService } from '../stockservice';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-add-stock',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './create-stocks.html',
  styleUrl: './create-stocks.css'
})
export class CreateStocks {

  name: string = '';
  symbol: string = '';
  price: number = 0;

  errorMessage: string = '';
  successMessage: string = '';
  isSuccess: boolean = false;

  constructor(
    private service: StockService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  onAdd(form: NgForm) {

    this.errorMessage = '';
    this.isSuccess = false;

    if (form.invalid) {
      this.errorMessage = "Please fill all required fields";
      return;
    }

    const stockData = {
      stockName: this.name,
      stockSymbol: this.symbol,
      currentProoce: this.price
    };

    this.service.createStock(stockData).subscribe({
      next: (res: any) => {

        if (!res.success) {
          this.errorMessage = res.message;
          return;
        }

        this.successMessage = "Stock added successfully";
        this.isSuccess = true;

        form.resetForm();
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || "Something went wrong";
        this.cdr.detectChanges();
      }
    });
  }

  goBack() {
    this.router.navigate(['/admin']);
  }
}