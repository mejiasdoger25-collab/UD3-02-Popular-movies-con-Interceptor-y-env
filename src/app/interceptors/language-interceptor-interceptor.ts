import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../environments/environment.development';

export const languageInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith(environment.tmdbBaseUrl)) {
    return next(req);
  }

  return next(
    req.clone({
      params: req.params.set('language', 'es-ES'),
    }),
  );
};
