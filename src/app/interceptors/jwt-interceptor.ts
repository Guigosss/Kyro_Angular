import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { switchMap } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { environment } from '../../environments/environments';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const authService: AuthService = inject(AuthService);
  const token = authService.connectedUser()?.accessToken;

  const isAuthUrl = req.url.endsWith('/login') || req.url.endsWith('/refresh');

  if (token && req.url.startsWith(environment.apiUrl) && !isAuthUrl) {

    //- Refresh Token
    if (authService.isTokenExpired()) {
      return authService.refresh().pipe(
        switchMap((user) => {
          const clone = req.clone({ setHeaders: { Authorization: `Bearer ${user.accessToken}` } });
          return next(clone);
        }),
      );
    }

    req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }

  return next(req);
};
