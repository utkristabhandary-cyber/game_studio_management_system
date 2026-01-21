
export interface User {
  id: string;
  username: string;
  password?: string; // Only for in-memory simulation, not to be stored in real apps
  role: 'admin' | 'developer' | 'viewer';
}
