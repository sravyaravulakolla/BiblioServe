import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';
import { BookService } from '../../services/book.service';
import { CategoryService } from '../../services/category.service';
import { ToastrService } from 'ngx-toastr';

import * as XLSX from 'xlsx';
declare var bootstrap: any;

interface Book {
  bookId: number;
  title: string;
  author: string;
  categoryName: string;
  categoryId:number,
  price: number;
  availableCopies: number;
  imageUrl?: string;
  libraryName?: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  books: any[] = [];
  filteredBooks: any[] = [];
  categories: string[] = [];
  searchText: string = '';
  selectedCategory: string = 'All';
  selectedSort: string = 'title';
  selectedBook: any;

  pageSize = 6;          // Number of books per page
currentPage = 1;        // Current page (starts at 1)
displayedBooks: any[] = []; // Subset of filteredBooks to display

userRole: string | null = null;

  constructor(private router: Router, private http: HttpClient, private authService: AuthService,
    private bookService: BookService,
    private categoryService: CategoryService, private toastr: ToastrService) {}

  ngOnInit(): void {
      // this.toastr.success('Test toast!');
      this.userRole = this.authService.getUserRole();
    
    this.loadBooks();
    this.loadCategories();
    window.addEventListener('triggerBorrow', (event: any) => {
      const bookId = event.detail;
      const book = this.books.find(b => b.bookId === bookId);
      if (book) {
        this.borrowBook(book);
      }
    });
  }

  loadBooks() {
    this.bookService.getAllBooks().subscribe((res: any[]) => {
      this.books = res;
      this.applyFilters();
    });
  }
  loadCategories() {
    this.categoryService.getAllCategories().subscribe((res: any[]) => {
      // Extract unique category names from API response
      this.categories = Array.from(new Set(res.map(c => c.name)));
    });
  }
  searchBooks() {
    this.applyFilters();
  }

  applyFilters() {
    const search = this.searchText.toLowerCase();
  
    this.filteredBooks = this.books.filter(book =>
      (book.title.toLowerCase().includes(search) ||
       book.categoryName.toLowerCase().includes(search) ||
       book.libraryName.toLowerCase().includes(search)) &&
      (this.selectedCategory === 'All' || book.categoryName === this.selectedCategory)
    );
  
    if (this.selectedSort === 'title') {
      this.filteredBooks.sort((a, b) => a.title.localeCompare(b.title));
    } else if (this.selectedSort === 'price') {
      this.filteredBooks.sort((a, b) => a.price - b.price);
    } else if (this.selectedSort === 'copies') {
      this.filteredBooks.sort((a, b) => b.availableCopies - a.availableCopies);
    }
  
    // Reset lazy loading state
    this.currentPage = 1;
    this.displayedBooks = this.filteredBooks.slice(0, this.pageSize);
  }
  loadMoreBooks() {
    this.currentPage++;
    const nextItems = this.filteredBooks.slice(0, this.pageSize * this.currentPage);
    this.displayedBooks = nextItems;
  }
    

  openBookModal(book: Book) {
    this.selectedBook = book;

    const modalElement = document.getElementById('bookDetailsModal');
    const modal = new bootstrap.Modal(modalElement);
    modal.show();
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
  borrowBook(book: Book | null) {
    if (!book) return;  // Exit early if null
  
    if (!this.authService.isLoggedIn()) {
      // Hide the modal properly before navigating
      const modalElement = document.getElementById('bookDetailsModal');
      const modalInstance = bootstrap.Modal.getInstance(modalElement);
      modalInstance?.hide();
  
      // Remove the modal backdrop manually
      const backdrop = document.querySelector('.modal-backdrop');
      if (backdrop) {
        backdrop.remove();
      }
  
      // Save intended action in localStorage
      localStorage.setItem('redirectAfterLogin', JSON.stringify({ action: 'borrow', bookId: book.bookId }));
      this.router.navigate(['/login']);
      return;
    }
    const userRole = this.authService.getUserRole();
    if (userRole?.toLowerCase() !== 'borrower') {
      alert('Only users with Borrower role can borrow books.');
      return;
    }
  
    this.bookService.borrowBook(book.bookId).subscribe({
      next: (res) => {
        this.toastr.success(res.message || 'Book borrowed successfully.');
        this.loadBooks(); // refresh book list to update availableCopies
      },
      error: (err) =>this.toastr.error(err.error?.message || 'Failed to borrow book.')
    });  }
    changeBookCopies(book: Book, change: number) {
      console.log(book.categoryId);
      if (!book) return;
    
      const newAvailableCopies = book.availableCopies + change;
    
      if (newAvailableCopies < 0) {
        this.toastr.error('Cannot have negative copies.');
        return;
      }
    
      const updatedBook = {
        bookId: book.bookId,
        title: book.title,
        author: book.author,
        price: book.price,
        categoryId: book.categoryId, // Keep existing or provide a dynamic value if needed
        imageUrl: book.imageUrl,
        availableCopies: newAvailableCopies
      };
    
      this.bookService.updateBook(book.bookId, updatedBook).subscribe({
        next: (res) => {
          this.toastr.success('Book copies updated successfully.');
          this.loadBooks();
          this.selectedBook.availableCopies = newAvailableCopies;
        },
        error: (err) => {
          console.error(err);
          this.toastr.error(err.error?.message || 'Failed to update book copies.');
        }
      });
    }
    
    deleteBook(book: Book) {
      if (!book) return;
    
      if (confirm(`Are you sure you want to delete "${book.title}"? This action cannot be undone.`)) {
        this.bookService.deleteBook(book.bookId).subscribe({
          next: () => {
            this.toastr.success('Book deleted successfully.');
            const modalElement = document.getElementById('bookDetailsModal');
        const modalInstance = bootstrap.Modal.getInstance(modalElement);
        modalInstance?.hide();

        // Remove backdrop manually (in case needed)
        const backdrop = document.querySelector('.modal-backdrop');
        if (backdrop) backdrop.remove();
        
        // Reload books list
        this.loadBooks();
          },
          error: (err) => {
            console.error(err);
            this.toastr.error(err.error?.message || 'Failed to delete book.');
          }
        });
      }
      
    }
    canOpenModal(book: any): boolean {
      const role = this.userRole ?? ''; // fallback to empty string if null
      if (['Admin', 'Librarian', 'Samaritan'].includes(role)) return true;
      return book.availableCopies > 0;
    }
    selectedFile: File | null = null;
bulkUploadMessage = '';
bulkUploadSuccess = false;

onFileSelected(event: any) {
  this.selectedFile = event.target.files[0];
}


uploadBulkBooks() {
  if (!this.selectedFile) return;

  const reader = new FileReader();
  reader.onload = (e: any) => {
    const data = new Uint8Array(e.target.result);
    const workbook = XLSX.read(data, { type: 'array' });
    const firstSheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[firstSheetName];
    const jsonData: any[] = XLSX.utils.sheet_to_json(worksheet);

    // Convert jsonData to match BookDTO structure
    const booksDto = jsonData.map(b => ({
      title: b.Title,
      author: b.Author,
      categoryId: b.CategoryId,
      price: b.Price,
      availableCopies: b.AvailableCopies,
      imageUrl: b.ImageUrl || ''
    }));

    this.bookService.bulkAddBooks(booksDto).subscribe({
      next: (res) => {
        this.bulkUploadMessage = 'Books uploaded successfully!';
        this.bulkUploadSuccess = true;
        this.loadBooks();
      },
      error: (err) => {
        console.error(err);
        this.bulkUploadMessage = 'Failed to upload books. Check your file format.';
        this.bulkUploadSuccess = false;
      }
    });
  };

  reader.readAsArrayBuffer(this.selectedFile);
}

  
    
    
    
  
}
