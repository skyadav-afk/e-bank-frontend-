import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { Auth } from '../services/auth'; // Adjust path if needed

@Injectable()
export class AppHttpInterceptor implements HttpInterceptor {
  constructor(private authService: Auth) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    console.log('******************************');
    console.log("Access token from AuthService:", this.authService.accessToken);
    console.log(request.url);

    if (!request.url.includes('/auth/login')) {
      let newRequest = request.clone({
        headers: request.headers.set('Authorization', 'Bearer ' + this.authService.accessToken)
      });
      return next.handle(newRequest);
    }

    return next.handle(request);
  }
}
