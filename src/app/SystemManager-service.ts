import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class SystemManagerService{
   private baseUrl = 'http://localhost:8080/eat/esm';
  constructor(private http: HttpClient) {}
  private getHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`
      })
    };
  }
   getOrganizations(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/listOrganization`, this.getHeaders());
  }
    getAllUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/listAllEmployees`, this.getHeaders());
  }
   getAllAdmin(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/listAllAdmins`, this.getHeaders());
  }
  getAdminsByOrg(orgId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/listAdminsUnderOrganization/${orgId}`, this.getHeaders());
  }
  addUser(user: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/createUser`,user, this.getHeaders());
  }
  addOrganization(org: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/create-organization`, org,this.getHeaders());
  }



 
}