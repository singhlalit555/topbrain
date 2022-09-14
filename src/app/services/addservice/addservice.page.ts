import { Component, OnInit } from '@angular/core';
import { ToastController } from '@ionic/angular';
import firebase from 'firebase/app';
import { Location } from '@angular/common';

@Component({
  selector: 'app-addservice',
  templateUrl: './addservice.page.html',
  styleUrls: ['./addservice.page.scss'],
})
export class AddservicePage implements OnInit {

  serviceName: string;
  serviceDescription: string;
  serviceDuration: number;
  serviceActive: boolean;
  servicePrice: number;
  uid: string;
  email: string;

  constructor(
    private toastCtrl: ToastController,
    private location: Location) { }

  ngOnInit() {
    firebase.auth().onAuthStateChanged((user) => {
      if (user) {

        this.uid = user.uid
        this.email = user.email
        console.log(this.uid)
      }

    });

  }

  addService() {
    firebase.firestore().collection("services").add({
      serviceOwnerUID: this.uid,
      serviceName: this.serviceName,
      serviceDescription: this.serviceDescription,
      serviceDuration: this.serviceDuration,
      serviceActive: true,
      servicePrice: this.servicePrice

    }).then(async doc => {
      console.log("dsfsfsfd")
      const toast = await this.toastCtrl.create({
        message: "Service " + this.serviceName + " added successfully",
        duration: 3000,
        position: 'top'
      });
      toast.present();

    }).catch(async err => {
      const toast = await this.toastCtrl.create({
        message: err.message,
        duration: 3000,
        position: 'top'
      });
      toast.present();
    })

  }



  goBack() {
    // this.router.navigateByUrl('/tabs/feed');
    this.location.back();
  }

}
