import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../employee-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee',
  imports: [CommonModule, FormsModule],
  templateUrl: './employee.html',
  styleUrl: './employee.css',
})
export class Employee {
  erroMessage: any;

  constructor(private empService: EmployeeService,private cdr: ChangeDetectorRef) {

  }
  showToastMsg: boolean = false;
toastMessage: string = '';
toastType: string = 'success';
  AllStocksValue: any;
  stocks: any[] = [];
  isBuyOrSellClicked: boolean = false;
  quantity: number = 1;
  totalValue = 0;
  investedAmount = 0;
  totalReturn = 0;
  oneDayReturn = 0;
  selectedStock: any = null;
  errorMessage = '';
  username: string ='';
  showBalance = true;

  BUY: any;

  ngOnInit() {

      setTimeout(() => {
    this.username = localStorage.getItem('username') || '';
    this.username = this.username.toLowerCase();
    this.username = this.username.charAt(0).toUpperCase() + this.username.slice(1);
  });
    this.fetchStockDetails();

  }
showToast(message: string, type: string = 'success') {
  this.toastMessage = message;
  this.toastType = type;
  this.showToastMsg = true;

  setTimeout(() => {
    this.showToastMsg = false;
  }, 3000);

  this.cdr.detectChanges();
}
  fetchStockDetails() {
    this.empService.getPortfolio().subscribe({
      next: (data: any) => {

         this.AllStocksValue = { ...data };
         console.log(this.AllStocksValue)
      this.stocks = [...data.holdings];
      console.log(this.stocks)

      this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }
  toggleBalance() {
    this.showBalance = !this.showBalance;
  }

  openBuy(stock: any, buy: string) {
    this.selectedStock = stock;
    this.isBuyOrSellClicked = true;
    this.BUY = buy;
  }
  openSell(stock: any, sell: string) {
    this.selectedStock = stock;
    this.isBuyOrSellClicked = true;
    this.BUY = sell;
  }

  get total() {
    return this.quantity * ((this.selectedStock?.currentValue)/this.selectedStock.quantity);
  }
confirm() {
  const payload = {
    stockSymbol: this.selectedStock.stockCode,
    
    quantity: this.quantity
  };

  if (this.BUY === 'BUY') {
    this.empService.buyStocks(payload).subscribe({
      next: (res: any) => {

        this.errorMessage = '';

       this.showToast(res.message, 'success');

       setTimeout(() => {
        this.isBuyOrSellClicked = false;
        this.selectedStock = null;
        this.fetchStockDetails();
        this.BUY = '';
      }, 3000);

        this.cdr.detectChanges(); 
      },

      error: (err) => {
        this.errorMessage = err.error?.message || "Something went wrong";
        this.showToast(this.errorMessage, 'error');
      }
    });

  } else {

    this.empService.sellStocks(payload).subscribe({
      next: (res: any) => {

        if (!res.success) {
          this.errorMessage = res.message;
          return;
        }

        this.showToast(res.message, 'success');

        
        setTimeout(() => {
      this.isBuyOrSellClicked = false;
      this.selectedStock = null;
      this.fetchStockDetails();
      this.BUY = '';
    }, 3000);

        this.cdr.detectChanges();
      },

      error: (err) => {
        this.errorMessage = err.error?.message || "Something went wrong";
        console.log(err);
        this.showToast(this.errorMessage, 'error');
      }
    });
  }
}
  cancel() {
    this.isBuyOrSellClicked = false;
    this.selectedStock = null;
  }
  
}