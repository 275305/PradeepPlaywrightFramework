export interface UserModel {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface ApiErrorModel {
  error: string;
  message: string;
  status: number;
}
