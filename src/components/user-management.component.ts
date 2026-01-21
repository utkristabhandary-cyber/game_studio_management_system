import { Component, input, output, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../services/user.service';
import { User } from '../models/user.interface';

@Component({
  standalone: true,
  selector: 'app-user-management',
  template: `
    <div class="p-6 bg-white shadow-lg rounded-lg">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-2xl font-semibold text-gray-800">User Management</h2>
        <button
          (click)="close.emit()"
          class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors"
        >
          Back to Games
        </button>
      </div>

      @if (userService.isAdmin()) {
        <p class="text-lg text-gray-700 mb-4">Total Users: <span class="font-bold">{{ userService.getUsers().length }}</span></p>

        @if (deleteSuccessMessage()) {
          <div class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span class="block sm:inline">{{ deleteSuccessMessage() }}</span>
          </div>
        }
        @if (deleteErrorMessage()) {
          <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span class="block sm:inline">{{ deleteErrorMessage() }}</span>
          </div>
        }

        <ul class="divide-y divide-gray-200">
          @for (user of userService.getUsers(); track user.id) {
            <li class="py-4 flex items-center justify-between">
              <div class="flex-1">
                <p class="text-lg font-medium text-gray-800">{{ user.username }}</p>
                <p class="text-sm text-gray-600">Role: <span class="capitalize">{{ user.role }}</span></p>
                <p class="text-xs text-gray-400">ID: {{ user.id }}</p>
              </div>
              @if (currentUser()?.id !== user.id) {
                <button
                  (click)="onDeleteUser(user.id, user.username)"
                  class="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors"
                >
                  Delete User
                </button>
              } @else {
                <span class="text-sm text-gray-500">You (Admin)</span>
              }
            </li>
          }
        </ul>
      } @else {
        <p class="text-red-600 text-center py-8">Access Denied: Only Admin users can manage accounts.</p>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule]
})
export class UserManagementComponent {
  currentUser = input<User | null>(null);
  close = output<void>();

  userService = inject(UserService);
  // Add signal to Angular core imports
  deleteSuccessMessage = signal<string | null>(null);
  // Add signal to Angular core imports
  deleteErrorMessage = signal<string | null>(null);

  onDeleteUser(userId: string, username: string): void {
    this.deleteSuccessMessage.set(null);
    this.deleteErrorMessage.set(null);

    if (this.currentUser()?.id === userId) {
      this.deleteErrorMessage.set('You cannot delete your own admin account!');
      return;
    }

    if (confirm(`Are you sure you want to delete user '${username}'?`)) {
      this.userService.deleteUser(userId);
      this.deleteSuccessMessage.set(`User '${username}' deleted successfully.`);
      setTimeout(() => this.deleteSuccessMessage.set(null), 3000);
    }
  }
}