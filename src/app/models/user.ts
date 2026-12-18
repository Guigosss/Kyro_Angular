import { RoleResponse } from './role';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface UserResponse {
  id: number;
  username: string;
  role: RoleResponse;
}

export interface UserTokenResponse {
  user: UserResponse;
  accessToken: string;
  refreshToken: string;
}
