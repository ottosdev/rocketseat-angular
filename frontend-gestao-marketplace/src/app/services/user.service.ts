import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../enviroment/enviroment.dev';
import { IAuthSuccessResponse } from '../pages/interfaces/auth-success-response';
import { ILogin, ILoginResponse } from '../pages/interfaces/login';

@Injectable({
  providedIn: 'root' // Significa uma unica instancia para toda a aplicacao
})
export class UserService {
  private readonly httpClient = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  validateUser() {
    return this.httpClient.get<IAuthSuccessResponse>(`${this.apiUrl}/protected`);
  }

  login(payload: ILogin) {
    return this.httpClient.post<ILoginResponse>(`${this.apiUrl}/users/login`, payload);
  }
}
