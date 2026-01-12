import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router, UrlTree } from '@angular/router';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean | UrlTree | Promise<boolean | UrlTree> {
    const isLoggedIn = sessionStorage.getItem('currentUser');

    if (isLoggedIn) {
      return true;
    }else {
        // Redirect to sign-in page
        return this.router.navigate(['/user/signIn']);
      }
    }
  }
