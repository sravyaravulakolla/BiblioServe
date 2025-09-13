import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private apiUrl = 'https://localhost:7108/api/Books';

  constructor(private http: HttpClient) {}

  getAllBooks(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  borrowBook(bookId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/${bookId}`, {}); // Borrow endpoint
  }

  returnBook(bookId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/return`, { bookId }); // Return endpoint
  }
  updateBook(bookId: number, bookData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${bookId}`, bookData);
  }
  deleteBook(bookId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${bookId}`);
  }
  bulkAddBooks(booksDto: any[]) {
    return this.http.post(`${this.apiUrl}/bulk`, booksDto);
  }
  
  
}
