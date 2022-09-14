import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import firebase from 'firebase/app';

@Component({
  selector: 'app-folder',
  templateUrl: './folder.page.html',
  styleUrls: ['./folder.page.scss'],
})
export class FolderPage implements OnInit {
  public folder: string;
  displayName:string;

  public appPages = [
    { title: 'home', url: '/folder/home', icon: 'mail' },
    { title: 'profile', url: '/folder/profile', icon: 'heart' },
    { title: 'profile', url: '/folder/service', icon: 'heart' },
    { title: 'settings', url: '/folder/settings', icon: 'archive' },

  ];
  public labels = ['Family', 'Friends', 'Notes', 'Work', 'Travel', 'Reminders'];
  constructor
    (private activatedRoute: ActivatedRoute,
      private toastCtrl: ToastController,
      private router: Router

    ) { }

  ngOnInit() {
    this.folder = this.activatedRoute.snapshot.paramMap.get('id');
    firebase.auth().onAuthStateChanged((user) => {

      if (user) {
// console.log(user.refreshToken)
        // this.router.navigateByUrl('/home');
        this.displayName=user.displayName
           }
    
    });

  }


  logout() {
    firebase.auth().signOut().then(async a => {
      let toast = await this.toastCtrl.create({
        message: "You have been sucessfully logged out.",
        duration: 3000,
      });
      toast.present();
      this.router.navigateByUrl("")
    }).catch(err => {
      console.log(err)
    })
  }
  

}
