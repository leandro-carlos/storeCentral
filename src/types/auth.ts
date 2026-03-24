export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginPayload {
  access_token: string;
  token_type: string;
  expires_in: string;
  user: AuthUser;
}

export interface AuthSession {
  token: string;
  user: AuthUser;
}
