import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
declare var bootstrap: any;

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  isLoggedIn: boolean = false;
  userRole: string | null = null;
  userName: string = 'User';
  userEmail: string = '';
  editMode = false;

  constructor(private router: Router, private authService: AuthService) {}

  ngOnInit(): void {
    this.isLoggedIn = this.authService.isLoggedIn();
    this.userRole = this.authService.getUserRole();
    this.userName = localStorage.getItem('userName') || 'User';
    this.userEmail = localStorage.getItem('userEmail') || 'user@example.com';
  }
  openProfileModal() {
    const modalEl = document.getElementById('profileModal');
    if (modalEl) {
        const modal = new bootstrap.Modal(modalEl, { backdrop: false });
        modal.show();
    } else {
        console.error('Profile modal element not found.');
    }

}

  toggleEditMode() {
    this.editMode = !this.editMode;
  }

  updateProfile() {
    // Call API to update user profile (mock implementation below)
    console.log('Updated profile:', { name: this.userName, email: this.userEmail });

    // Optionally update localStorage
    localStorage.setItem('userName', this.userName);
    localStorage.setItem('userEmail', this.userEmail);

    this.editMode = false;

    const modalEl = document.getElementById('profileModal');
  const modal = bootstrap.Modal.getInstance(modalEl);
  if (modal) modal.hide();

  alert('Profile updated successfully!');
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }

  logout() {
    this.authService.logout();
    this.isLoggedIn = false;
    this.userRole = null;
    this.router.navigate(['/']);
  }
}
