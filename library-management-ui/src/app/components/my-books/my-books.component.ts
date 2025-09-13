import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-my-books',
  standalone:true,
  templateUrl: './my-books.component.html',
  imports:[CommonModule],
  styleUrls: ['./my-books.component.css']
})
export class MyBooksComponent implements OnInit {
  borrowedBooks: any[] = [];
  apiUrl = 'https://localhost:7108/api/BorrowingRecord';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadBorrowedBooks();
  }

  loadBorrowedBooks(): void {
    this.http.get<any[]>(`${this.apiUrl}/GetAllBorrowedBooks`).subscribe({
      next: (data) => {
        this.borrowedBooks = data;
      },
      error: (err) => {
        console.error('Failed to load borrowed books', err);
      }
    });
  }

  returnBook(borrowingRecordId: number): void {
    this.http.put(`${this.apiUrl}/ReturnBook/${borrowingRecordId}`, null).subscribe({
      next: () => {
        alert('Book returned successfully');
        this.loadBorrowedBooks(); // Reload list
      },
      error: (err) => {
        console.error('Return failed', err);
        alert('Failed to return book.');
      }
    });
  }
}
