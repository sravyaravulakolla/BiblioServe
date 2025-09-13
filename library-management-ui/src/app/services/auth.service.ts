import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, retry, tap } from 'rxjs/operators';
import { User } from '../models/user';
import { Login } from '../models/login';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Replace with your backend API URL
  baseUrl = 'https://localhost:7108/api/Auth';  

  constructor(private http: HttpClient) {}

  // 🔹 Register user
  register(newUser: User): Observable<any> {
    return this.http.post(`${this.baseUrl}/Register`, newUser).pipe(
      retry(1),
      catchError(this.errorHandler)
    );
  }

  // 🔹 Login user
  login(userLogin: Login): Observable<any> {
    return this.http.post(`${this.baseUrl}/Login`, userLogin).pipe(
      tap((res: any) => {
        if (res.token) {
          this.saveToken(res.token);
          if (res.role) {
            localStorage.setItem('userRole', res.role);
            localStorage.setItem('userName',res.userName);
            localStorage.setItem('userEmail',res.userEmail);
          }
        }
      }),
      catchError(this.errorHandler)
    );
  }

  // 🔹 Save token to localStorage
  saveToken(token: string) {
    localStorage.setItem('authToken', token);
  }

  // 🔹 Get token
  getToken(): string | null {
    return localStorage.getItem('authToken');
  }

  // 🔹 Remove token (Logout)
  logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
  }

  // 🔹 Get user role
  getUserRole(): string | null {
    return localStorage.getItem('userRole');
  }

  // 🔹 Check if logged in
  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // 🔹 Error handler
  errorHandler(error: any) {
    let errorMessage = '';
    if (error.error instanceof ErrorEvent) {
      errorMessage = error.error.message;
    } else {
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    console.error(errorMessage);
    return throwError(() => errorMessage);
  }
}
