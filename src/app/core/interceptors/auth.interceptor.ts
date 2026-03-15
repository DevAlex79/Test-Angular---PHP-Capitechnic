import { HttpInterceptorFn } from '@angular/common/http';

const AUTH_TOKEN = 'token123';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authReq = req.clone({
    headers: req.headers.set('AUTH_TOKEN', AUTH_TOKEN),
  });
  return next(authReq);
};
