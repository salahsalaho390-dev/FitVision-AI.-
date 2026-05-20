export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  bio?: string;
  followers: number;
  following: number;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}
