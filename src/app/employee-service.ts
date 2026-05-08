import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})


export class EmployeeService {
  private baseUrl = 'http://localhost:8080/eat/employee';


  constructor(private http: HttpClient) { }


  private getHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`
      })
    };
  }


  getPortfolio(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/portfolioDashboard`, this.getHeaders());
  }

  listAllStocks(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/listStocks`, this.getHeaders());
  }

  buyStocks(buyData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/buyStock`, buyData, this.getHeaders());
  }

  sellStocks(sellData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/sellStock`, sellData, this.getHeaders());
  }
  getTransactions(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/getTransactionHistory`,this.getHeaders());
  }
}
