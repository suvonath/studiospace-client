export interface AuthUser {
  id: string;
  email: string;
  name: string;
  image?: string;
}

export interface AuthResponse {
  success: boolean;
  user: AuthUser | null;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}
