
import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { Game } from '../models/game.interface';

@Component({
  standalone: true,
  selector: 'app-game-list',
  template: `
    <div class="p-6 bg-white shadow-lg rounded-lg min-h-full">
      <h2 class="text-2xl font-semibold mb-6 text-gray-800">Current Game Projects</h2>
      <div class="text-xs text-gray-400 mb-4">Games count: {{ games().length }}</div>
      @if (games().length === 0) {
        <p class="text-gray-500">No game projects added yet. Start by creating one!</p>
      } @else {
        <ul class="divide-y divide-gray-200">
          @for (game of games(); track game.id) {
            <li
              (click)="gameSelected.emit(game)"
              class="py-4 flex items-center cursor-pointer hover:bg-gray-50 transition-colors duration-150 ease-in-out px-4 -mx-4 rounded-md"
            >
              <img
                [ngSrc]="game.imageUrl"
                alt="Game Thumbnail for {{ game.title }}"
                width="80"
                height="60"
                class="rounded-md object-cover mr-4 flex-shrink-0"
              >
              <div class="flex-1">
                <p class="text-lg font-medium text-blue-700">{{ game.title }}</p>
                <p class="text-sm text-gray-600">Genre: {{ game.genre }}</p>
                <p class="text-sm text-gray-500">Status: {{ game.status }}</p>
              </div>
              <div class="text-right">
                @if (game.expectedReleaseDate) {
                  <p class="text-sm text-gray-600">Release: {{ game.expectedReleaseDate | date:'shortDate' }}</p>
                } @else {
                  <p class="text-sm text-gray-600">Release: TBD</p>
                }
                <button
                  class="mt-2 px-3 py-1 text-sm font-medium text-blue-600 bg-blue-100 rounded-md hover:bg-blue-200 transition-colors"
                >
                  View Details
                </button>
              </div>
            </li>
          }
        </ul>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, NgOptimizedImage]
})
export class GameListComponent {
  games = input.required<Game[]>();
  gameSelected = output<Game>();
}
