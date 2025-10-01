import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IAuthSuccessResponse } from '../pages/interfaces/auth-success-response';
import { ILogin, ILoginResponse } from '../pages/interfaces/login';
import { environment } from '../../environments/environment.development';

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
