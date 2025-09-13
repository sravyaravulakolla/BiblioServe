import { Component, OnInit } from '@angular/core';
import { LibraryService } from '../../services/library.service';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Library } from '../../models/library';

declare var bootstrap: any;

@Component({
  selector: 'app-library-list',
  standalone: true,
  templateUrl: './library-list.component.html',
  imports: [FormsModule, CommonModule],
  styleUrls: ['./library-list.component.css']
})
export class LibraryListComponent implements OnInit {
  currentPage = 1;
pageSize = 5;
libraries: Library[] = []; // fetched from API
newLibrary: Library = { name: '', address: '', maximumCapacity: 1, books: [], categories: [] };
  selectedLibrary: any = null;
  isEditMode = false;
  editLibraryData: any = {};
  userRole: string = '';
  newCategoryName: string = '';

  constructor(
    private libraryService: LibraryService,
    private toastr: ToastrService,
    private authService: AuthService 
  ) {}

  ngOnInit(): void {
    this.userRole = this.authService.getUserRole() || '';
    this.loadLibraries();
  }
  pagedLibraries(): Library[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.libraries.slice(start, start + this.pageSize);
  }
  
  totalPages(): number {
    return Math.ceil(this.libraries.length / this.pageSize);
  }
  
  totalPagesArray(): number[] {
    return Array.from({ length: this.totalPages() }, (_, i) => i + 1);
  }
  
  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages()) this.currentPage = page;
  }
  
  prevPage() { this.goToPage(this.currentPage - 1); }
  nextPage() { this.goToPage(this.currentPage + 1); }
  loadLibraries() {
    this.libraryService.getAllLibraries().subscribe({
      next: (res) => (this.libraries = res),
      error: () => this.toastr.error('Failed to load libraries.')
    });
  }

  openLibraryDetailsModal(library: any) {
    this.isEditMode = false;
    this.selectedLibrary = null;
    this.libraryService.getLibraryById(library.libraryId).subscribe({
      next: (res) => {
        this.selectedLibrary = res;
        this.editLibraryData = { ...res };

        const modalEl = document.getElementById('libraryDetailsModal');
        const modal = new bootstrap.Modal(modalEl);
        modal.show();
      },
      error: () => this.toastr.error('Failed to load details.')
    });
  }

  enableEditMode() {
    this.isEditMode = true;
  }

  updateLibrary() {
    const payload = {
      name: this.editLibraryData.name,
      address: this.editLibraryData.address,
      maximumCapacity: this.editLibraryData.maximumCapacity
    };
  
    this.libraryService.updateLibrary(this.selectedLibrary.libraryId, payload).subscribe({
      next: () => {
        this.toastr.success('Library updated successfully.');
        this.loadLibraries();
        this.isEditMode = false;
        this.openLibraryDetailsModal(this.editLibraryData);
      },
      error: () => this.toastr.error('Failed to update library.')
    });
  }
  

  deleteLibrary(libraryId: number) {
    if (confirm('Are you sure you want to delete this library?')) {
      this.libraryService.deleteLibrary(libraryId).subscribe({
        next: () => {
          this.toastr.success('Library deleted successfully.');
          this.loadLibraries();
          const modalEl = document.getElementById('libraryDetailsModal');
          const modalInstance = bootstrap.Modal.getInstance(modalEl);
          modalInstance?.hide();
        },
        error: () => this.toastr.error('Failed to delete library (in use?)')
      });
    }
  }
  addCategory() {
    if (!this.newCategoryName.trim()) return;
  
    const newCategory = {
      name: this.newCategoryName,
      libraryId: this.selectedLibrary.libraryId
    };
  
    this.libraryService.addCategory(newCategory).subscribe({
      next: (response) => {
        this.toastr.success('Category added successfully.');
        this.selectedLibrary.categories.push(response);  // response is the new CategoryDto
        this.newCategoryName = '';
      },
      error: () => this.toastr.error('Failed to add category.')
    });
  }
  
  deleteCategory(categoryId: number) {
    this.libraryService.deleteCategory(categoryId).subscribe({
      next: () => {
        this.toastr.success('Category deleted successfully.');
        this.selectedLibrary.categories = this.selectedLibrary.categories.filter((c: { categoryId: number }) => c.categoryId !== categoryId);
      },
      error: (err) => {
        const msg = err.error?.message || 'Failed to delete category.';
        this.toastr.error(msg);
      }
    });
  }
  getBookCountByCategory(categoryId: number): number {
    return this.selectedLibrary.books.filter((b: any) => b.CategoryName === categoryId).length;
  }
  openAddLibraryModal() {
    this.newLibrary = { name: '', address: '', maximumCapacity: 1, books: [], categories: [] };
  
    const modalEl = document.getElementById('addLibraryModal');
    if (modalEl) {
      setTimeout(() => {    // <-- ensure Angular has rendered modal
        const modal = new bootstrap.Modal(modalEl, { backdrop: 'static', keyboard: false });
        modal.show();
      }, 0);
    } else {
      console.error('Add Library modal element not found!');
    }
  }
  
  
  
  
  addLibrary() {
    if (!this.newLibrary.name.trim() || !this.newLibrary.address.trim()) {
      this.toastr.error('Please fill in all required fields.');
      return;
    }
  
    this.libraryService.addLibrary(this.newLibrary).subscribe({
      next: (res) => {
        this.libraries.push(res);
        this.currentPage = this.totalPages();
  
        const modalEl = document.getElementById('addLibraryModal');
        const modalInstance = bootstrap.Modal.getInstance(modalEl);
        modalInstance?.hide();
  
        this.newLibrary = { name: '', address: '', maximumCapacity: 1, books: [], categories: [] };
        this.toastr.success('Library added successfully.');
      },
      error: (err) => {
        console.error(err);
        this.toastr.error('Failed to add library.');
      }
    });
  }
  
  
  
}
