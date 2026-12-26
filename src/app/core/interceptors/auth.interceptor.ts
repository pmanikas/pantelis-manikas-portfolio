import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpInterceptor } from '@angular/common/http';
import { AuthService } from './../services/auth.service';
import { environment } from 'src/environments/environment';

@Injectable()
export class AuthenticationInterceptor implements HttpInterceptor {

  constructor(
    private authService: AuthService,
  ){}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): any {
    const token: string | null = this.authService.getToken();

    // Only our own API gets the token, and only when there is one
    if (!token || !request.url.startsWith(environment.API_ROOT)) return next.handle(request);

    const setAuthorizationToken = request.clone({
      headers: request.headers.set('Authorization', `${token}`)
    });

    return next.handle(setAuthorizationToken);
  }
}
