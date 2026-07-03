import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../../environments/environment.development';

export const authTokenInterceptor: HttpInterceptorFn = (req, next) => {
  if (!environment.authToken || req.headers.has('X-Auth-Token')) {
    return next(req);
  }

  const requestWithAuthToken = req.clone({
    setHeaders: {
      'X-Auth-Token': environment.authToken,
    },
  });

  return next(requestWithAuthToken);
};
