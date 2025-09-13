import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'https://localhost:7108/api/Users';

  constructor(private http: HttpClient) {}

  getAllUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/GetAllUsers`);
  }

  changeRole(userId: string, newRole: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/ChangeUserRole/${userId}`, { newRole });
  }

  deleteUser(userId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/DeleteUser/${userId}`);
  }
  // UserService
editUser(userId: string, updatedData: any): Observable<any> {
  return this.http.put(`${this.apiUrl}/EditUser/${userId}`, updatedData);
}

}
