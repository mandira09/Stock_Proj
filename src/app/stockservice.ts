import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class StockService {

  private baseUrl = 'http://localhost:8080/eat/admin';

  constructor(private http: HttpClient) {}

  private getHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`
      })
    };
  }

  getEmployeesUnderAdmin() {
    return this.http.get<any[]>(`${this.baseUrl}/listEmployees`, this.getHeaders());
  }
  updateBuy(id: number) {
    return this.http.put(`${this.baseUrl}/employee/${id}/updateBuy`, {}, this.getHeaders());
  }
  updateSell(id: number) {
    return this.http.put(`${this.baseUrl}/employee/${id}/updateSell`, {}, this.getHeaders());
  }
  updateBoth(id: number) {
    return this.http.put(`${this.baseUrl}/employee/${id}/updateBoth`, {}, this.getHeaders());
  }
  updateStatus(id: number) {
    return this.http.put(`${this.baseUrl}/employee/${id}/updateStatus`, {}, this.getHeaders());
  }
  createStock(stock: any) {
  return this.http.post( `${this.baseUrl}/createStock`,stock,this.getHeaders());
  }
  getStocks() {
  return this.http.get<any[]>(`${this.baseUrl}/getAllStocksUnderAdmin`,this.getHeaders());
}
updateStockPrice(data: any) {
  return this.http.put( `${this.baseUrl}/updateStockPrice`,data,this.getHeaders());
}




}