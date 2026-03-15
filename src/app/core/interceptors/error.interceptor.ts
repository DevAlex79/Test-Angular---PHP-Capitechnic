import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let message: string;

      switch (error.status) {
        case 401:
          message = 'Non autorisé : token invalide.';
          break;
        case 404:
          message = 'Ressource introuvable.';
          break;
        case 400:
          message = `Requête invalide : ${error.error?.error ?? 'erreur inconnue'}.`;
          break;
        case 405:
          message = 'Méthode HTTP non autorisée.';
          break;
        default:
          message = `Erreur inattendue (${error.status}).`;
      }

      console.error(`[HTTP Error] ${message}`, error);
      return throwError(() => new Error(message));
    })
  );
};
