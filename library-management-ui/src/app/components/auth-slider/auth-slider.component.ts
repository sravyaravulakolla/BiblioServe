import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { Register } from '../../models/register';

@Component({
  selector: 'app-auth-slider',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './auth-slider.component.html',
  styleUrls: ['./auth-slider.component.css']
})
export class AuthSliderComponent implements OnInit {
  activeTab: 'login' | 'register' = 'login';

  loginForm!: FormGroup;
  registerForm!: FormGroup;

  submittedLogin = false;
  submittedRegister = false;

  loginError: string = '';
  registerError: string = '';

  showLoginPassword = false;
  showRegisterPassword = false;
  showConfirmPassword = false;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      Email: ['', [Validators.required, Validators.email]],
      Password: ['', [Validators.required, Validators.minLength(6)]]
    });

    this.registerForm = this.fb.group({
      FullName: ['', [Validators.required, Validators.minLength(3)]],
      Email: ['', [Validators.required, Validators.email]],
      Password: ['', [Validators.required, Validators.minLength(6)]],
      ConfirmPassword: ['', Validators.required],
      Role: ['Borrower', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  // Password match validator
  passwordMatchValidator(form: FormGroup) {
    const password = form.get('Password')?.value;
    const confirm = form.get('ConfirmPassword')?.value;
    if (password !== confirm) {
      form.get('ConfirmPassword')?.setErrors({ mismatch: true });
    } else {
      form.get('ConfirmPassword')?.setErrors(null);
    }
    return null;
  }

  // Getters
  get fLoginEmail() { return this.loginForm.get('Email'); }
  get fLoginPassword() { return this.loginForm.get('Password'); }
  get fRegisterFullName() { return this.registerForm.get('FullName'); }
  get fRegisterEmail() { return this.registerForm.get('Email'); }
  get fRegisterPassword() { return this.registerForm.get('Password'); }
  get fConfirmPassword() { return this.registerForm.get('ConfirmPassword'); }
  get fRegisterRole() { return this.registerForm.get('Role'); }

  toggleTab(tab: 'login' | 'register') {
    this.activeTab = tab;
    this.loginError = '';
    this.registerError = '';
    this.submittedLogin = false;
    this.submittedRegister = false;
  }

  toggleLoginPassword() { this.showLoginPassword = !this.showLoginPassword; }
  toggleRegisterPassword() { this.showRegisterPassword = !this.showRegisterPassword; }
  toggleConfirmPassword() { this.showConfirmPassword = !this.showConfirmPassword; }

  login(): void {
    this.submittedLogin = true;
    this.loginError = '';
    if (this.loginForm.invalid) return;

    this.authService.login(this.loginForm.value).subscribe({
      next: (res: any) => {
        if (res.token) {
          alert('Login successful!');
          window.location.href = '/';
        }
      },
      error: () => this.loginError = 'Invalid email or password!'
    });
  }

  register(): void {
    this.submittedRegister = true;
    this.registerError = '';
    if (this.registerForm.invalid) return;

    this.authService.register(this.registerForm.value).subscribe({
      next: () => {
        alert('Registration successful!');
        this.toggleTab('login');
      },
      error: (err) => this.registerError = 'Registration failed: ' + err
    });
  }
}
