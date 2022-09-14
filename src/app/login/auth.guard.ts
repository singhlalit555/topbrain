import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router, Route, CanLoad, UrlSegment } from '@angular/router';
import { Observable } from 'rxjs';
import firebase from 'firebase';
import { AuthService } from './auth.service';


@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate, CanLoad {
  isAuth = false

  constructor(private router: Router,
    private authService: AuthService) { }


  canActivate(next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {

    return new Promise((resolve, reject) => {
      console.log("inside")
      firebase.auth().onAuthStateChanged((user: firebase.User) => {
        if (user && user.emailVerified) {
          console.log(user.uid)
          // if (user) {
          // console.log(user)
          // this.authService.getStoredData().subscribe();
          resolve(true);
          // this.router.navigateByUrl('/home');


        } else {
          console.log("route to login")
          this.router.navigateByUrl('');
          resolve(false);
          console.log("route ")

        }
      });
    });
  }

  canLoad(
    route: Route,
    segments: UrlSegment[]
  ): Observable<boolean> | Promise<boolean> | boolean {
    firebase.auth().onAuthStateChanged(user => {
      if (user) {
        this.isAuth = true
      }
      else {
        this.isAuth = false
        // this.router.navigateByUrl("/login")
      }
    });
    return this.isAuth

  }


}