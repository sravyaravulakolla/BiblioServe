import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LibraryService {
  private apiUrl = 'https://localhost:7108/api/Library';
  private categoryApiUrl = 'https://localhost:7108/api/Category';

  constructor(private http: HttpClient) {}

  // Library APIs
  getAllLibraries(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getLibraryById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  addLibrary(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  updateLibrary(id: number, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  deleteLibrary(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // Category APIs
  getAllCategories(): Observable<any> {
    return this.http.get(this.categoryApiUrl);
  }

  getCategoryById(id: number): Observable<any> {
    return this.http.get(`${this.categoryApiUrl}/${id}`);
  }

  addCategory(categoryDto: any): Observable<any> {
    return this.http.post(this.categoryApiUrl, categoryDto);
  }

  updateCategory(id: number, categoryDto: any): Observable<any> {
    return this.http.put(`${this.categoryApiUrl}/${id}`, categoryDto);
  }

  deleteCategory(id: number): Observable<any> {
    return this.http.delete(`${this.categoryApiUrl}/${id}`);
  }
}
