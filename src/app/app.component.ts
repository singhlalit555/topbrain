import { Component } from '@angular/core';
import { waitForAsync } from '@angular/core/testing';
import { ActivatedRoute, NavigationEnd, NavigationStart, Router } from '@angular/router';
import firebase from 'firebase/app';
import { filter } from 'rxjs/operators';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  uid = null;
  showMenu = false;
  currentUrlPath = "";
  currentRoute: string;
  public appPages = [
    { title: 'home', url: '/home', icon: 'mail' },
    { title: 'Profile', url: '/profile', icon: 'paper-plane' },
    { title: 'Favorites', url: '/folder/Favorites', icon: 'heart' },
    { title: 'Archived', url: '/folder/Archived', icon: 'archive' },
    { title: 'Trash', url: '/folder/Trash', icon: 'trash' },
    { title: 'Spam', url: '/folder/Spam', icon: 'warning' },
  ];
  public labels = ['Family', 'Friends', 'Notes', 'Work', 'Travel', 'Reminders'];
  authSubscription: firebase.Unsubscribe;
  constructor(private router: Router,
    private activatedRoute: ActivatedRoute) {


  }

  ngOnInit() {
    // this.getPath();
    // this.Auth();
  }



  async getPath() {
    this.router.events.subscribe(
      (event: any) => {
        if (event instanceof NavigationEnd) {
          this.currentUrlPath = this.router.url;
          console.log('this.router.url', this.router.url);
          this.Auth();
        }
      }
    );
  }

  Auth() {

    console.log(this.currentUrlPath)

    if (this.currentUrlPath == "/" || this.currentUrlPath == "/index" || this.currentUrlPath == "/login") {
      console.log("hfghf")
      this.showMenu = false;
    }
    else {
      console.log("lalit")
      this.uid = ""
      firebase.auth().onAuthStateChanged((user) => {

        if (user) {
          this.uid = user.uid
          this.showMenu = true;
          console.log(user.displayName)
          console.log(this.showMenu)


        }
      });

    }

  }
}