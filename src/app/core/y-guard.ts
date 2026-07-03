import { CanActivateFn, Router } from '@angular/router';
import { LoginService } from './services/login-service';
import { inject } from '@angular/core';

export const Guard: CanActivateFn = (route, state) => {
  const loginService = inject(LoginService);
  const router = inject(Router);
  const targetUrl = state?.url ?? route?.routeConfig?.path ?? '';
  if (!loginService.userDetailsSubject()) {
    loginService.redirectUrl = targetUrl;
    router.navigate(['/login']);
    return false;
  }
  return true;
};
