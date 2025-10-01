import { Router, type CanActivateFn } from '@angular/router';
import { UserAuthService } from '../../services/user-auth.service';
import { inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { UserService } from '../../services/user.service';

export const loginGuard: CanActivateFn = async (route, state) => {
  const _userAuthService = inject(UserAuthService);
  const _userervice = inject(UserService);
  const _router = inject(Router);
  const HAS_TOKEN = _userAuthService.getUserToken();

  if (!HAS_TOKEN) return true;

  try {
    await firstValueFrom(_userervice.validateUser());
    // token valido redirecionar para os produtos
    return _router.navigate(['/products']);
  } catch (error) {
    return true;
  }
};
