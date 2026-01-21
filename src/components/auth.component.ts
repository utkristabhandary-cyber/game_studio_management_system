
import { Component, output, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../services/user.service';
import { User } from '../models/user.interface';

@Component({
  standalone: true,
  selector: 'app-auth',
  template: `
    <div class="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <div class="w-full max-w-md bg-white shadow-xl rounded-lg p-8">
        <h2 class="text-3xl font-bold text-center text-gray-800 mb-8">{{ isLoginMode() ? 'Login' : 'Register' }}</h2>

        @if (errorMessage()) {
          <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span class="block sm:inline">{{ errorMessage() }}</span>
          </div>
        }
        @if (successMessage()) {
          <div class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span class="block sm:inline">{{ successMessage() }}</span>
          </div>
        }

        <form [formGroup]="authForm()" (ngSubmit)="onSubmit()" class="space-y-6">
          <div>
            <label for="username" class="block text-sm font-medium text-gray-700 mb-1">Username</label>
            <input
              id="username"
              type="text"
              formControlName="username"
              class="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Enter your username"
            >
            @if (authForm().get('username')?.invalid && (authForm().get('username')?.dirty || authForm().get('username')?.touched)) {
              <p class="mt-1 text-sm text-red-600">Username is required.</p>
            }
          </div>
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              id="password"
              type="password"
              formControlName="password"
              class="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Enter your password"
            >
            @if (authForm().get('password')?.invalid && (authForm().get('password')?.dirty || authForm().get('password')?.touched)) {
              <p class="mt-1 text-sm text-red-600">Password is required (min 3 characters).</p>
            }
          </div>

          @if (!isLoginMode()) {
            <div>
              <label for="role" class="block text-sm font-medium text-gray-700 mb-1">Role</label>
              <select
                id="role"
                formControlName="role"
                class="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <!-- Only allow registration as Developer or Viewer, Admin is pre-defined -->
                <option value="developer">Developer</option>
                <option value="viewer">Viewer</option>
              </select>
            </div>
          }

          <button
            type="submit"
            [disabled]="authForm().invalid"
            class="w-full inline-flex justify-center py-3 px-6 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition duration-150 ease-in-out"
          >
            {{ isLoginMode() ? 'Login' : 'Register' }}
          </button>
        </form>

        <div class="mt-6 text-center">
          <button
            (click)="toggleMode()"
            class="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            {{ isLoginMode() ? "Don't have an account? Register" : "Already have an account? Login" }}
          </button>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule]
})
export class AuthComponent {
  loginSuccess = output<void>();
  registerSuccess = output<void>();

  userService = inject(UserService);
  fb = inject(FormBuilder);

  isLoginMode = signal(true);
  errorMessage = signal<string | null>(null);
  successMessage = signal<string | null>(null);

  authForm = signal(this.fb.group({
    username: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(3)]],
    role: ['developer'] // Default role for registration
  }));

  onSubmit(): void {
    this.errorMessage.set(null);
    this.successMessage.set(null);

    if (this.authForm().invalid) {
      this.errorMessage.set('Please fill out all required fields correctly.');
      return;
    }

    const { username, password, role } = this.authForm().value;

    if (this.isLoginMode()) {
      const success = this.userService.login(username!, password!);
      if (success) {
        this.loginSuccess.emit();
        this.successMessage.set('Login successful!');
      } else {
        this.errorMessage.set('Invalid username or password.');
      }
    } else {
      // Pass the error message from service directly
      if (username === 'admin') {
        this.errorMessage.set('Cannot register with username "admin".');
        return;
      }

      const success = this.userService.register(username!, password!, role as User['role']);
      if (success) {
        this.successMessage.set('Registration successful! Please log in.');
        this.toggleMode(); // Switch to login mode after successful registration
        this.authForm().reset({ username: username, password: '', role: 'developer' }); // Keep username, clear password
      } else {
        this.errorMessage.set('Registration failed. Username might already exist or invalid role.');
      }
    }
  }

  toggleMode(): void {
    this.isLoginMode.update(mode => !mode);
    this.errorMessage.set(null);
    this.successMessage.set(null);
    this.authForm().reset({ role: 'developer' }); // Reset form when toggling mode
  }
}
