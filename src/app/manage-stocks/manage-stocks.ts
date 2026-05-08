
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StockService } from '../stockservice';

@Component({
  selector: 'app-manage-stocks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-stocks.html',
  styleUrl: './manage-stocks.css',
})
export class ManageStocks implements OnInit {

  stocks: any[] = [];
  editId: number | null = null;
  newPrice: any;

  isPopupVisible = false;
  isError = false;
  message = '';

  constructor(
    private service: StockService,
    private cdr: ChangeDetectorRef
  ) {}

  trackById(index: number, item: any): number {
    return item.id;
  }

  ngOnInit(): void {
    this.loadStocks();
  }

  loadStocks() {
    this.service.getStocks().subscribe({
      next: (data) => {
        console.log("STOCKS:", data);
        this.stocks = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        alert('No data in database');
      }
    });
  }

  editPrice(stock: any) {
    this.editId = stock.id;
    this.newPrice = stock.price;
  }

  savePrice(stock: any) {

    const payload = {
      stockSymbol: stock.stockSymbol,
      price: this.newPrice
    };

    this.service.updateStockPrice(payload).subscribe({
      next: (res: any) => {

        if (res.success === false) {
          this.showPopup(res.message, true);
          return;
        }

        stock.price = this.newPrice;
        this.editId = null;

        this.showPopup("Price updated successfully", false);
        this.cdr.detectChanges();
      },

      error: (err) => {
        console.error(err);
        this.showPopup("Failed to update price", true);
      }
    });
  }

  cancelEdit() {
    this.editId = null;
  }
  showPopup(msg: string, isError: boolean = false) {
    this.message = msg;
    this.isError = isError;
    this.isPopupVisible = true;
  }

  closePopup() {
    this.isPopupVisible = false;
  }
}
