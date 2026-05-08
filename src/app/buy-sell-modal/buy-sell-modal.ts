import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-buy-sell-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './buy-sell-modal.html',
  styleUrl: './buy-sell-modal.css'
})
export class BuySellModal {

   stock: any;
   type: string = ''; 

   close = new EventEmitter<void>();

  quantity: number = 1;
  price: number = 0;

  ngOnInit() {
    this.price = this.stock?.currentPrice || 0;
  }

  get total() {
    return this.quantity * this.price;
  }

  confirm() {
    console.log(this.type, this.stock.name, this.quantity);

    this.close.emit();
  }

  cancel() {
    this.close.emit();
  }
}