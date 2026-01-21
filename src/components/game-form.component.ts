import { Component, output, ChangeDetectionStrategy, signal, input, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Game } from '../models/game.interface';
import { CommonModule } from '@angular/common';
import { User } from '../models/user.interface';

@Component({
  standalone: true,
  selector: 'app-game-form',
  template: `
    <div class="p-6 bg-white shadow-lg rounded-lg">
      <h2 class="text-2xl font-semibold mb-6 text-gray-800">Create New Game Project</h2>
      @if (currentUser() && currentUser()?.role === 'admin') {
        <form [formGroup]="gameForm()" (ngSubmit)="onSubmit()" class="space-y-4">
          <div>
            <label for="title" class="block text-sm font-medium text-gray-700 mb-1">Game Title</label>
            <input
              id="title"
              type="text"
              formControlName="title"
              class="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="e.g., Epic Fantasy Adventure"
            >
            @if (gameForm().get('title')?.invalid && (gameForm().get('title')?.dirty || gameForm().get('title')?.touched)) {
              <p class="mt-1 text-sm text-red-600">Title is required.</p>
            }
          </div>
          <div>
            <label for="genre" class="block text-sm font-medium text-gray-700 mb-1">Genre</label>
            <input
              id="genre"
              type="text"
              formControlName="genre"
              class="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="e.g., RPG, Puzzle, Strategy"
            >
            @if (gameForm().get('genre')?.invalid && (gameForm().get('genre')?.dirty || gameForm().get('genre')?.touched)) {
              <p class="mt-1 text-sm text-red-600">Genre is required.</p>
            }
          </div>
          <div>
            <label for="status" class="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              id="status"
              formControlName="status"
              class="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
              <option value="">Select Status</option>
              <option value="Planning">Planning</option>
              <option value="Development">Development</option>
              <option value="Alpha">Alpha</option>
              <option value="Beta">Beta</option>
              <option value="Released">Released</option>
              <option value="Canceled">Canceled</option>
            </select>
            @if (gameForm().get('status')?.invalid && (gameForm().get('status')?.dirty || gameForm().get('status')?.touched)) {
              <p class="mt-1 text-sm text-red-600">Status is required.</p>
            }
          </div>
          <div>
            <label for="description" class="block text-sm font-medium text-gray-700 mb-1">Game Description</label>
            <textarea
              id="description"
              formControlName="description"
              rows="4"
              class="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Describe the game's concept, features, and gameplay."
            ></textarea>
            @if (gameForm().get('description')?.invalid && (gameForm().get('description')?.dirty || gameForm().get('description')?.touched)) {
              <p class="mt-1 text-sm text-red-600">Description is required.</p>
            }
          </div>
          <div>
            <label for="expectedReleaseDate" class="block text-sm font-medium text-gray-700 mb-1">Expected Release Date</label>
            <input
              id="expectedReleaseDate"
              type="date"
              formControlName="expectedReleaseDate"
              class="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
          </div>
          <div>
            <label for="budget" class="block text-sm font-medium text-gray-700 mb-1">Budget (USD)</label>
            <input
              id="budget"
              type="number"
              formControlName="budget"
              class="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="e.g., 1000000"
            >
            @if (gameForm().get('budget')?.invalid && (gameForm().get('budget')?.dirty || gameForm().get('budget')?.touched)) {
              <p class="mt-1 text-sm text-red-600">Budget must be a positive number.</p>
            }
          </div>
          <div>
            <label for="imageUrl" class="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
            <input
              id="imageUrl"
              type="url"
              formControlName="imageUrl"
              class="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="e.g., https://picsum.photos/300/200"
            >
            @if (gameForm().get('imageUrl')?.invalid && (gameForm().get('imageUrl')?.dirty || gameForm().get('imageUrl')?.touched)) {
              <p class="mt-1 text-sm text-red-600">Valid image URL is required.</p>
            }
          </div>
          <button
            type="submit"
            [disabled]="gameForm().invalid"
            class="w-full inline-flex justify-center py-3 px-6 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition duration-150 ease-in-out"
          >
            Add Game Project
          </button>
          @if (successMessage()) {
            <p class="mt-4 text-green-600 text-center">{{ successMessage() }}</p>
          }
        </form>
      } @else {
        <div class="text-center py-8">
          <p class="text-gray-600">You must be logged in as an <span class="font-semibold">Admin</span> to create new game projects.</p>
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule]
})
export class GameFormComponent {
  gameCreated = output<Omit<Game, 'id' | 'startDate' | 'createdBy' | 'updateHistory'>>();
  currentUser = input<User | null>(null);
  successMessage = signal<string | null>(null);

  fb = inject(FormBuilder);

  gameForm = signal(this.fb.group({
    title: ['', Validators.required],
    genre: ['', Validators.required],
    status: ['', Validators.required],
    description: ['', Validators.required],
    expectedReleaseDate: [null as string | null],
    budget: ['', Validators.required],
    imageUrl: ['https://picsum.photos/300/200', [Validators.required, Validators.pattern(/^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i)]]
  }));

  onSubmit(): void {
    if (this.gameForm().valid && this.currentUser()?.role === 'admin') {
      const formValue = this.gameForm().value;
      const newGameData: Omit<Game, 'id' | 'startDate' | 'createdBy' | 'updateHistory'> = {
        title: formValue.title!,
        genre: formValue.genre!,
        status: formValue.status! as Game['status'],
        description: formValue.description!,
        expectedReleaseDate: formValue.expectedReleaseDate ? new Date(formValue.expectedReleaseDate) : null,
        budget: Number(formValue.budget),
        imageUrl: formValue.imageUrl!,
      };

      this.gameCreated.emit(newGameData);
      this.successMessage.set('Game project added successfully!');
      this.gameForm().reset({
        title: '',
        genre: '',
        status: '',
        description: '',
        expectedReleaseDate: null,
        budget: '',
        imageUrl: 'https://picsum.photos/300/200'
      });
      // Clear success message after a few seconds
      setTimeout(() => this.successMessage.set(null), 3000);
    }
  }
}