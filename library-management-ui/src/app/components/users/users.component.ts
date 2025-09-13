import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';  // Import your service
import { User } from '../../models/user';
import { AuthService } from '../../services/auth.service';
declare var bootstrap: any;

@Component({
  selector: 'app-users',
  standalone: true,
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css'],
  imports: [FormsModule, CommonModule]
})
export class UsersComponent implements OnInit {
  users: any[] = [];
  paginatedUsers: any[] = [];
  allRoles = ['Admin', 'Borrower', 'Samaritan'];
  selectedRoles: { [key: string]: string } = {};
  editUserData: any = {};

  currentPage = 1;
  pageSize = 5;
  totalPages = 1;
  totalPagesArray: number[] = [];
  newUser: User = new User();


  constructor(private userService: UserService, private authService:AuthService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getAllUsers().subscribe({
      next: (data) => {
        // Ensure that Roles and BorrowedBooks are arrays
        this.users = data.map(user => ({
          ...user,
          Roles: user.roles || [],
          BorrowedBooks: user.borrowedBooks || [],
          id: user.id,
          FullName: user.fullName,
          Email: user.email,
          roles: user.roles || []
        }));
        // console.log(this.users);
        this.users.forEach(user => {
          this.selectedRoles[user.id] = user.roles[0] || '';
        });
        this.totalPages = Math.ceil(this.users.length / this.pageSize);
        this.totalPagesArray = Array.from({ length: this.totalPages }, (_, i) => i + 1);
        this.goToPage(1);
      },
      error: (err) => console.error('Failed to load users', err)
    });
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    const start = (page - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.paginatedUsers = this.users.slice(start, end);
  }

  editUser(user: any): void {
    this.openEditUserModal(user);
  }

  changeRole(userId: string): void {
    const newRole = this.selectedRoles[userId];
    this.userService.changeRole(userId, newRole).subscribe({
      next: () => {
        alert('Role updated successfully.');
        this.loadUsers();
      },
      error: (err) => console.error('Role change failed', err)
    });
  }

  deleteUser(userId: string) {
    if (!userId) return;
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(userId).subscribe({
        next: () => {
          alert('User deleted successfully.');
          this.loadUsers(); // refresh table
        },
        error: err => console.error('Failed to delete user', err)
      });
    }
  }
  addUser() {
    if (!this.newUser.FullName.trim() || !this.newUser.Email.trim() || !this.newUser.Password.trim() || !this.newUser.Role) {
      alert('Please fill in all fields.');
      return;
    }
  
    this.authService.register(this.newUser).subscribe({
      next: () => {
        alert('User added successfully.');
        this.loadUsers(); // reload the table
        const modalEl = document.getElementById('addUserModal');
        bootstrap.Modal.getInstance(modalEl)?.hide();
        this.newUser = new User(); // reset form
      },
      error: (err) => {
        console.error('Failed to add user', err);
        alert('Error adding user: ' + err);
      }
    });
  }
  openAddUserModal() {
    this.newUser = new User();
    const modalEl = document.getElementById('addUserModal');
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
  }
  openEditUserModal(user: any) {
    this.editUserData = { ...user }; // clone object
    const modalEl = document.getElementById('editUserModal');
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
  }

  updateUser() {
    this.userService.editUser(this.editUserData.id, this.editUserData).subscribe({
      next: (res: any) => {
        // res might be string or object
        const msg = typeof res === 'string' ? res : res.text || 'User updated successfully';
        alert(msg);
        this.loadUsers();
        const modalEl = document.getElementById('editUserModal');
        bootstrap.Modal.getInstance(modalEl)?.hide();
      },
      error: err => {
        console.error(err);
        const msg = err.error ? JSON.stringify(err.error) : err.message;
        alert('Failed to update user: ' + msg);
      }
    });
  }
  
  showToast(title: string, message: string) {
    const toastEl: any = document.getElementById('liveToast');
    document.getElementById('toastTitle')!.innerText = title;
    document.getElementById('toastBody')!.innerText = message;
    const toast = new bootstrap.Toast(toastEl);
    toast.show();
  }
  
  
}
