import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../environments/environment.development';

export const tmdbApiKeyInterceptor: HttpInterceptorFn = (req, next) => {
  //solo tocamos las peticiones dirigidas a TMDB, la única api que tenemos ahora
  if (!req.url.startsWith(environment.tmdbBaseUrl)) {
    return next(req);
  }

  const reqWithKey = req.clone({
    params: req.params.set('api_key', environment.tmdbApiKey),
  });

  return next(reqWithKey);
};