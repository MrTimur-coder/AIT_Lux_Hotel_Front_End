export interface LoginData {
  email: string;
  password: string;
}

export interface AccessToken {
  accessToken: string;
  expiresIn: number;
}
