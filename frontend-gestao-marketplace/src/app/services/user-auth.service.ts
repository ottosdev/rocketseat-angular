import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserAuthService {
  getUserToken() {
    return localStorage.getItem('userToken');
  }

  setUserToken(token: string) {
    localStorage.setItem('userToken', token);
  }

  clearLocalStorage() {
    localStorage.clear();
  }
}
