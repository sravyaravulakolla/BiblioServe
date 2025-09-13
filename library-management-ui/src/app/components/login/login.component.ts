import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  submitted = false;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      Email: ['', [Validators.required, Validators.email]],
      Password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  // Easy access to form controls in template
  get f() {
    return this.loginForm.controls;
  }

  login(): void {
    this.submitted = true;
    this.errorMessage = '';

    if (this.loginForm.invalid) {
      return;
    }

    this.authService.login(this.loginForm.value).subscribe({
      // next: (res: any) => {
      //   if (res.token) {
      //     alert('Login successful!');
      //     const role = localStorage.getItem('userRole')?.toLowerCase();
      //     // this.router.navigate([`${role}`]);
      //   }
      // },
      next: (res: any) => {
        if (res.token) {
          alert('Login successful!');
      
          const redirectInfoStr = localStorage.getItem('redirectAfterLogin');
          if (redirectInfoStr) {
            const redirectInfo = JSON.parse(redirectInfoStr);
            localStorage.removeItem('redirectAfterLogin');
      
            if (redirectInfo.action === 'borrow' && redirectInfo.bookId) {
              // Navigate back to home or book details page and trigger borrow flow
              this.router.navigate(['']).then(() => {
                window.dispatchEvent(new CustomEvent('triggerBorrow', { detail: redirectInfo.bookId }));
              });
              return;
            }
          }
      
          this.router.navigate(['/home']);
        }
      },      
      error: () => {
        this.errorMessage = 'Invalid email or password!';
      }
    });
  }
}
