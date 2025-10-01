export interface ILogin {
  email: string;
  password: string;
}

export interface ILoginResponse {
  message: string;
  data: {
    token: string;
    user: {
      id: number;
      email: string;
    }
  }
}