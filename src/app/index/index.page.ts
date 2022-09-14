import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import firebase from 'firebase/app';

@Component({
  selector: 'app-index',
  templateUrl: './index.page.html',
  styleUrls: ['./index.page.scss'],
})
export class IndexPage implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
    firebase.auth().onAuthStateChanged((user) => {

      if (user) {
        this.router.navigateByUrl('/folder');

      }
    });
  }

  navigate(url) {
    firebase.auth().onAuthStateChanged((user) => {

      if (user) {
// console.log(user.refreshToken)
        this.router.navigateByUrl('/home');


      }
      else {
        this.router.navigateByUrl(url);
      }
    });


  }

}
