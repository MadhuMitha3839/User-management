export interface User {
  id?: number;
  username: string;
  email: string;
  jobRole: 'tech' | 'id' | 'gd' | 'qa';
}

export interface UserState {
  users: User[];
  loading: boolean;
  error: string | null;
}