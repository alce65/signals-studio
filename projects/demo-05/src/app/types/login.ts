export interface LoginFormModel {
  email: string;
  password: string;
  confirmPassword: string;
  rememberMe: boolean;
}

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe: boolean;
}
