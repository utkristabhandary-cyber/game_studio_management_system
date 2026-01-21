
export interface StatusUpdate {
  status: 'Planning' | 'Development' | 'Alpha' | 'Beta' | 'Released' | 'Canceled';
  timestamp: Date;
  updatedBy: string; // User ID who made the update
}

export interface Game {
  id: string;
  title: string;
  genre: string;
  status: 'Planning' | 'Development' | 'Alpha' | 'Beta' | 'Released' | 'Canceled';
  description: string;
  startDate: Date;
  expectedReleaseDate: Date | null;
  budget: number; // In USD, for example
  imageUrl: string; // URL for a game thumbnail/cover
  createdBy: string; // ID of the user who created this game
  updateHistory: StatusUpdate[]; // Track all status updates
}
