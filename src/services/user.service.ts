
import { Injectable, signal, computed } from '@angular/core';
import { User } from '../models/user.interface';

@Injectable({ providedIn: 'root' })
export class UserService {
  // Initialize with only one admin user, as requested
  private _users = signal<User[]>([
    { id: 'user-admin', username: 'admin', password: '1234567890', role: 'admin' },
  ]);
  currentUser = signal<User | null>(null);

  isLoggedIn = computed(() => this.currentUser() !== null);
  isAdmin = computed(() => this.currentUser()?.role === 'admin');
  isDeveloper = computed(() => this.currentUser()?.role === 'developer' || this.currentUser()?.role === 'admin');

  constructor() {
    console.log('UserService initialized. Default admin user: admin/1234567890');
  }

  login(username: string, password: string): boolean {
    const user = this._users().find(u => u.username === username && u.password === password);
    if (user) {
      this.currentUser.set(user);
      console.log(`User ${username} logged in as ${user.role}.`);
      return true;
    }
    console.warn('Login failed: Invalid credentials.');
    return false;
  }

  register(username: string, password: string, role: User['role']): boolean {
    // Prevent registering with the 'admin' username
    if (username === 'admin') {
      console.warn(`Registration failed: Cannot register with username 'admin'.`);
      return false;
    }

    if (this._users().some(u => u.username === username)) {
      console.warn(`Registration failed: Username '${username}' already exists.`);
      return false;
    }

    const newUser: User = {
      id: `user-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      username,
      password,
      role
    };
    this._users.update(users => [...users, newUser]);
    console.log(`User '${username}' registered with role '${role}'.`);
    return true;
  }

  logout(): void {
    this.currentUser.set(null);
    console.log('User logged out.');
  }

  getUsers(): User[] {
    return this._users();
  }

  deleteUser(userId: string): void {
    this._users.update(users => users.filter(u => u.id !== userId));
  }
}
