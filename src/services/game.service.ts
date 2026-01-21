
import { Injectable, signal } from '@angular/core';
import { Game } from '../models/game.interface';

@Injectable({ providedIn: 'root' })
export class GameService {
  // Initialize with sample games for demonstration
  private _games = signal<Game[]>([
    {
      id: 'game-sample-1',
      title: 'Cosmic Quest',
      genre: 'Action RPG',
      status: 'Development',
      description: 'An epic space exploration game where players discover alien worlds and engage in thrilling combat encounters. Features dynamic weather systems and procedurally generated dungeons.',
      startDate: new Date('2023-06-15'),
      expectedReleaseDate: new Date('2025-12-31'),
      budget: 5000000,
      imageUrl: 'https://picsum.photos/300/200?random=1',
      createdBy: 'admin-1',
      updateHistory: [
        { status: 'Planning', timestamp: new Date('2023-06-15'), updatedBy: 'admin-1' },
        { status: 'Development', timestamp: new Date('2024-01-10'), updatedBy: 'dev-1' }
      ]
    },
    {
      id: 'game-sample-2',
      title: 'Pixel Paradise',
      genre: 'Puzzle',
      status: 'Alpha',
      description: 'A charming pixel-art puzzle game with relaxing gameplay and beautiful soundtrack. Perfect for casual gamers seeking a peaceful gaming experience.',
      startDate: new Date('2024-02-20'),
      expectedReleaseDate: new Date('2025-06-30'),
      budget: 800000,
      imageUrl: 'https://picsum.photos/300/200?random=2',
      createdBy: 'admin-1',
      updateHistory: [
        { status: 'Planning', timestamp: new Date('2024-02-20'), updatedBy: 'admin-1' },
        { status: 'Development', timestamp: new Date('2024-08-15'), updatedBy: 'dev-1' },
        { status: 'Alpha', timestamp: new Date('2025-01-05'), updatedBy: 'dev-2' }
      ]
    },
    {
      id: 'game-sample-3',
      title: 'Dark Fortress',
      genre: 'Strategy',
      status: 'Beta',
      description: 'A tactical strategy game featuring real-time decision making and complex AI opponents. Build your empire, manage resources, and conquer the realm.',
      startDate: new Date('2023-01-10'),
      expectedReleaseDate: new Date('2025-04-15'),
      budget: 3500000,
      imageUrl: 'https://picsum.photos/300/200?random=3',
      createdBy: 'admin-1',
      updateHistory: [
        { status: 'Planning', timestamp: new Date('2023-01-10'), updatedBy: 'admin-1' },
        { status: 'Development', timestamp: new Date('2023-06-01'), updatedBy: 'dev-1' },
        { status: 'Alpha', timestamp: new Date('2024-06-20'), updatedBy: 'dev-2' },
        { status: 'Beta', timestamp: new Date('2025-01-15'), updatedBy: 'lead-dev' }
      ]
    }
  ]);

  games = this._games.asReadonly();

  constructor() {}

  addGame(game: Omit<Game, 'id' | 'startDate' | 'createdBy' | 'updateHistory'>, createdByUserId: string): void {
    const newGameId = `game-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    const newGame: Game = {
      ...game,
      id: newGameId,
      startDate: new Date(),
      expectedReleaseDate: game.expectedReleaseDate ? new Date(game.expectedReleaseDate) : null,
      budget: Number(game.budget), // Ensure budget is a number
      createdBy: createdByUserId,
      updateHistory: [
        {
          status: game.status,
          timestamp: new Date(),
          updatedBy: createdByUserId
        }
      ]
    };
    this._games.update(games => [...games, newGame]);
  }

  getGameById(id: string): Game | undefined {
    return this._games().find(game => game.id === id);
  }

  updateGameStatus(gameId: string, newStatus: Game['status'], updatedByUserId: string): void {
    this._games.update(games =>
      games.map(game =>
        game.id === gameId
          ? {
              ...game,
              status: newStatus,
              updateHistory: [
                ...game.updateHistory,
                { status: newStatus, timestamp: new Date(), updatedBy: updatedByUserId }
              ]
            }
          : game
      )
    );
  }
}
