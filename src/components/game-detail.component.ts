
import { Component, input, output, ChangeDetectionStrategy, effect, inject, signal } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { Game } from '../models/game.interface';
import { GeminiService } from '../services/gemini.service';
import { UserService } from '../services/user.service';
import { GameService } from '../services/game.service';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-game-detail',
  template: `
    <div class="p-6 bg-white shadow-lg rounded-lg">
      @if (game()) {
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-semibold text-gray-800">{{ game()!.title }}</h2>
          <button
            (click)="clearSelection.emit()"
            class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors"
          >
            Back to List
          </button>
        </div>

        <div class="border-t border-gray-200 pt-6 space-y-4">
          <div class="flex justify-center mb-4">
            <img
              [ngSrc]="game()!.imageUrl"
              alt="Game Cover for {{ game()!.title }}"
              width="400"
              height="250"
              class="rounded-lg shadow-md object-cover"
            >
          </div>
          <div>
            <h3 class="text-lg font-medium text-gray-700">Game ID:</h3>
            <p class="mt-1 text-gray-900">{{ game()!.id }}</p>
          </div>
          <div>
            <h3 class="text-lg font-medium text-gray-700">Genre:</h3>
            <p class="mt-1 text-gray-900">{{ game()!.genre }}</p>
          </div>
          <div>
            <h3 class="text-lg font-medium text-gray-700">Status:</h3>
            <p class="mt-1 text-gray-900">{{ game()!.status }}</p>
          </div>
          <div>
            <h3 class="text-lg font-medium text-gray-700">Start Date:</h3>
            <p class="mt-1 text-gray-900">{{ game()!.startDate | date:'fullDate' }}</p>
          </div>
          <div>
            <h3 class="text-lg font-medium text-gray-700">Expected Release Date:</h3>
            <p class="mt-1 text-gray-900">
              @if (game()!.expectedReleaseDate) {
                {{ game()!.expectedReleaseDate | date:'fullDate' }}
              } @else {
                TBD
              }
            </p>
          </div>
          <div>
            <h3 class="text-lg font-medium text-gray-700">Budget:</h3>
            <p class="mt-1 text-gray-900">{{ game()!.budget | currency:'USD':'symbol':'1.0-0' }}</p>
          </div>
          <div>
            <h3 class="text-lg font-medium text-gray-700">Description:</h3>
            <p class="mt-1 text-gray-900 whitespace-pre-wrap">{{ game()!.description }}</p>
          </div>
          <div>
            <h3 class="text-lg font-medium text-gray-700">Created By:</h3>
            <p class="mt-1 text-gray-900">{{ game()!.createdBy }}</p>
          </div>

          <!-- Edit Status Section -->
          @if (userService.isDeveloper()) {
            <div class="border-t border-gray-200 pt-6">
              <h3 class="text-xl font-semibold text-gray-800 mb-4">Edit Game Status</h3>
              <form [formGroup]="statusForm()" (ngSubmit)="onSaveStatus()" class="flex space-x-2 items-center">
                <select
                  formControlName="status"
                  class="flex-1 px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                >
                  <option value="Planning">Planning</option>
                  <option value="Development">Development</option>
                  <option value="Alpha">Alpha</option>
                  <option value="Beta">Beta</option>
                  <option value="Released">Released</option>
                  <option value="Canceled">Canceled</option>
                </select>
                <button
                  type="submit"
                  class="px-5 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  [disabled]="statusForm().invalid || statusForm().pristine"
                >
                  Save Status
                </button>
              </form>
              @if (statusSaveMessage()) {
                <p class="mt-2 text-sm text-green-600">{{ statusSaveMessage() }}</p>
              }
            </div>
          }


          <div class="border-t border-gray-200 pt-6">
            <h3 class="text-xl font-semibold text-gray-800 mb-4">Update History</h3>
            @if (game()!.updateHistory && game()!.updateHistory.length > 0) {
              <div class="space-y-3">
                @for (update of game()!.updateHistory | slice:0:game()!.updateHistory.length; track update.timestamp) {
                  <div class="flex items-start space-x-4 p-3 bg-gray-50 rounded-md border border-gray-100">
                    <div class="flex-shrink-0">
                      <span class="inline-flex items-center justify-center h-8 w-8 rounded-full bg-blue-100">
                        <span class="text-sm font-medium text-blue-700">{{ update.status.charAt(0).toUpperCase() }}</span>
                      </span>
                    </div>
                    <div class="flex-1">
                      <p class="text-sm font-medium text-gray-900">{{ update.status }}</p>
                      <p class="text-xs text-gray-500 mt-1">{{ update.timestamp | date:'medium' }}</p>
                      <p class="text-xs text-gray-600 mt-1">Updated by: {{ update.updatedBy }}</p>
                    </div>
                  </div>
                }
              </div>
            } @else {
              <p class="text-gray-500">No update history available.</p>
            }
          </div>

          <div class="border-t border-gray-200 pt-6">
            <h3 class="text-xl font-semibold text-gray-800 mb-4">AI-Generated Summary</h3>
            @if (geminiService.loading()) {
              <div class="flex items-center space-x-2 text-blue-600">
                <svg class="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Generating summary...</span>
              </div>
            } @else if (geminiService.error()) {
              <p class="mt-2 text-red-600">Error: {{ geminiService.error() }}</p>
            } @else if (summary()) {
              <p class="mt-1 text-gray-800 leading-relaxed">{{ summary() }}</p>
            } @else {
              <p class="mt-1 text-gray-500">No summary available. Try again or check API key.</p>
            }
          </div>
        </div>
      } @else {
        <p class="text-gray-600 text-center py-8">Select a game from the list to view its details.</p>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, NgOptimizedImage, ReactiveFormsModule]
})
export class GameDetailComponent {
  game = input.required<Game | null>();
  clearSelection = output<void>();

  geminiService = inject(GeminiService);
  userService = inject(UserService);
  gameService = inject(GameService);
  fb = inject(FormBuilder);

  summary = signal<string>('');
  statusSaveMessage = signal<string | null>(null);

  statusForm = signal(this.fb.group({
    status: ['']
  }));

  constructor() {
    effect(() => {
      const currentGame = this.game();
      if (currentGame) {
        this.geminiService.error.set(null); // Clear previous error
        this.statusForm().controls['status'].setValue(currentGame.status, { emitEvent: false });
        this.statusForm().markAsPristine(); // Reset pristine state after setting value

        // Only summarize if content is available and not already loading/summarized
        if (currentGame.description && !this.geminiService.loading()) {
          this.geminiService.summarizeGameDescription(currentGame.description).then(result => {
            this.summary.set(result);
          });
        } else if (!currentGame.description) {
          this.summary.set('No description to summarize.');
        }
      } else {
        this.summary.set(''); // Clear summary when no game is selected
        this.statusForm().reset({ status: '' });
      }
    });
  }

  onSaveStatus(): void {
    const currentGame = this.game();
    const newStatus = this.statusForm().controls['status'].value as Game['status'];
    const userId = this.userService.currentUser()?.id;

    if (currentGame && newStatus && userId) {
      this.gameService.updateGameStatus(currentGame.id, newStatus, userId);
      this.statusSaveMessage.set('Game status updated successfully!');
      this.statusForm().markAsPristine(); // Mark as pristine after saving
      setTimeout(() => this.statusSaveMessage.set(null), 3000);
    }
  }
}
