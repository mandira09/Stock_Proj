import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { EmployeeService } from '../employee-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-view-stocks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './view-stocks.html',
  styleUrl: './view-stocks.css',
})
export class ViewStocks implements OnInit {

  stocks: any[] = [];
  isBuyClicked: boolean = false;

  selectedStock: any = null;   
  quantity: number = 1;
  erroMessage: any;
showToastMsg: boolean = false;



showSuccessToast() {
  this.showToastMsg = true;

  setTimeout(() => {
    this.showToastMsg = false; 
  }, 3000);
}

  constructor(private empService: EmployeeService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.fetchStocks();
  }

  fetchStocks() {
    this.empService.listAllStocks().subscribe({
      next: (data) => {
        this.stocks = data;
        this.cdr.detectChanges();

      },
      error: (err) => console.error(err)
    });
  }

  openBuy(stock: any) {
    this.selectedStock = stock; 
    this.quantity = 1;
    this.isBuyClicked = true;
  }

  cancel() {
    this.isBuyClicked = false;
    this.selectedStock = null;
    this.cdr.detectChanges();
  }

  get total() {
    return this.quantity * (this.selectedStock?.price || 0);
  }

  confirm() {
    const payload = {
      stockSymbol: this.selectedStock.stockSymbol,
      quantity: this.quantity
    };
    this.showSuccessToast();
     this.cdr.detectChanges();
    console.log("BUY PAYLOAD:", payload);
    this.empService.buyStocks(payload).subscribe({
       next: (data) => {
        console.log("buyed successfully");
        

      },
      error: (err) => {
      
        this.erroMessage = err.error.message;
      }
      
    }); 
    setTimeout(() => {
    this.cancel(); 
  }, 3000);
  

   
  }
}