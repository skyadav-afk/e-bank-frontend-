import {CanActivateFn, Router} from '@angular/router';
import {inject} from '@angular/core';
import {Auth} from '../services/auth';

export const authorizationGuard: CanActivateFn = (route, state) => {
  const authService = inject(Auth);
  const router = inject(Router);
  if (authService.roles.includes('ADMIN')) {
    return true;
  }else {
    router.navigateByUrl('/admin/notAuthorized');
    return false;
  }

};


