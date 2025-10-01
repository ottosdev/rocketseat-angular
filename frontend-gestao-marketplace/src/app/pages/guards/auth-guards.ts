import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { UserAuthService } from '../../services/user-auth.service';
import { firstValueFrom } from 'rxjs';

export const authGuard: CanActivateFn = async (route, state) => {
  const _userService = inject(UserService);
  const _userAuthService = inject(UserAuthService);
  const _router = inject(Router);

  // Não permite acesso se o usuário não estiver autenticado
  const HAS_TOKEN = _userAuthService.getUserToken();

  if (!HAS_TOKEN) {
    _router.navigate(['/login']);
    return false;
  }

  try {
    // Tenta validar o token no backend
    await firstValueFrom(_userService.validateUser());

    // Se estiver na tela de login e o token for válido, redireciona para produtos
    // if (state.url === '/login') {
    //   _router.navigate(['/products']);
    // }
 
    // Se o token for inválido, redireciona para login
    return true;
  } catch (error) {
    return _router.navigate(['/login']);
  }
};
