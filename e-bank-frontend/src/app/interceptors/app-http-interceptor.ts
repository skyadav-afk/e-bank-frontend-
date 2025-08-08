import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import {catchError, Observable, throwError} from 'rxjs';
import { Injectable } from '@angular/core';
import { Auth } from '../services/auth'; // Adjust path if needed

@Injectable()
export class AppHttpInterceptor implements HttpInterceptor {
  constructor(private authService: Auth) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    if (!request.url.includes('/auth/login') && !request.url.includes('/auth/signup')) {
      let newRequest = request.clone({
        headers: request.headers.set('Authorization', 'Bearer ' + this.authService.accessToken)
      });
      return next.handle(newRequest).pipe(
        catchError(err => {
          if (err.status === 401) {
            this.authService.logout();
          }
          return throwError(err.message);
        })
      )
    }

    return next.handle(request);
  }
}
