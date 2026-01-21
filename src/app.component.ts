
import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameService } from './services/game.service';
import { Game } from './models/game.interface';
import { GameListComponent } from './components/game-list.component';
import { GameFormComponent } from './components/game-form.component';
import { GameDetailComponent } from './components/game-detail.component';
import { UserService } from './services/user.service';
import { AuthComponent } from './components/auth.component';
import { UserManagementComponent } from './components/user-management.component'; // Import new component

@Component({
  standalone: true,
  selector: 'app-root',
  template: `
    @if (!userService.isLoggedIn()) {
      <app-auth (loginSuccess)="onLoginSuccess()" (registerSuccess)="onRegisterSuccess()"></app-auth>
    } @else {
      <div class="min-h-screen flex flex-col">
        <header class="bg-blue-700 text-white p-6 shadow-md">
          <div class="container mx-auto flex justify-between items-center">
            <h1 class="text-3xl font-bold">Game Studio Management System</h1>
            <div class="flex items-center space-x-4">
              @if (userService.isAdmin()) {
                <button
                  (click)="showUserManagement.set(!showUserManagement())"
                  class="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded-md text-sm font-medium transition-colors"
                >
                  @if (showUserManagement()) {
                    Back to Games
                  } @else {
                    Manage Users
                  }
                </button>
              }
              <p class="text-blue-200 text-lg">
                Welcome, <span class="font-semibold">{{ userService.currentUser()?.username }}</span> ({{ userService.currentUser()?.role }})
              </p>
              <button
                (click)="onLogout()"
                class="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md text-sm font-medium transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </header>

        <main class="flex-1 container mx-auto p-6 bg-gray-50 min-h-screen">
          @if (showUserManagement()) {
            <app-user-management
              [currentUser]="userService.currentUser()"
              (close)="showUserManagement.set(false)"
            ></app-user-management>
          } @else {
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <!-- Game Form Section -->
              <div class="md:col-span-1">
                <app-game-form
                  [currentUser]="userService.currentUser()"
                  (gameCreated)="onGameCreate($event)"
                ></app-game-form>
              </div>

              <!-- Game List Section -->
              <div class="md:col-span-1">
                <app-game-list
                  [games]="gameService.games()"
                  (gameSelected)="onGameSelect($event)"
                ></app-game-list>
              </div>

              <!-- Game Detail Section -->
              <div class="md:col-span-1">
                <app-game-detail
                  [game]="selectedGame()"
                  (clearSelection)="selectedGame.set(null)"
                ></app-game-detail>
              </div>
            </div>
          }
        </main>

        <footer class="bg-gray-800 text-white p-6 mt-8 text-center">
          <p>&copy; {{ currentYear() }} Game Studio Inc. All rights reserved.</p>
          <p class="text-sm text-gray-400 mt-2">
            Disclaimer: This is a simulated, in-memory system. User accounts and game data will NOT persist on refresh.
          </p>
          <p class="text-sm text-gray-400 mt-2">Powered by Angular & Gemini API</p>
        </footer>
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    GameListComponent,
    GameFormComponent,
    GameDetailComponent,
    AuthComponent,
    UserManagementComponent // Add the new component here
  ]
})
export class AppComponent {
  gameService = inject(GameService);
  userService = inject(UserService);

  selectedGame = signal<Game | null>(null);
  currentYear = signal(new Date().getFullYear());
  showUserManagement = signal(false); // New signal to control user management view

  onLoginSuccess(): void {
    this.selectedGame.set(null); // Clear any selected game
    this.showUserManagement.set(false); // Hide user management on login
  }

  onRegisterSuccess(): void {
    // Optionally perform actions after successful registration
  }

  onLogout(): void {
    this.userService.logout();
    this.selectedGame.set(null); // Clear any selected game
    this.showUserManagement.set(false); // Hide user management on logout
  }

  onGameCreate(newGameData: Omit<Game, 'id' | 'startDate' | 'createdBy' | 'updateHistory'>): void {
    const creatorId = this.userService.currentUser()?.id;
    if (creatorId) {
      this.gameService.addGame(newGameData, creatorId);
    } else {
      console.error("Cannot create game: No user logged in or user ID missing.");
    }
  }

  onGameSelect(game: Game): void {
    this.selectedGame.set(game);
  }
}
