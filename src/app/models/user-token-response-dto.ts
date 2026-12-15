export interface RoleDto {
  id: number;
  name: string;
}

export interface UserDto {
  id: number;
  username: string;
  role: RoleDto;
}

export interface UserTokenResponseDto {
  user: UserDto;
  accessToken: string;
  refreshToken: string;
}
