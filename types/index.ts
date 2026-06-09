export interface User {
  id: number;
  username: string;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  userId: number;
  createdAt: string;
}

export interface AuthResponse {
  access_token: string;
  username: string;
  message?: string;
  data?: {
    access_token: string;
    username: string;
  };
}
