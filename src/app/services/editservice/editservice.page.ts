import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { Location } from '@angular/common';
import firebase from 'firebase/app';

@Component({
  selector: 'app-editservice',
  templateUrl: './editservice.page.html',
  styleUrls: ['./editservice.page.scss'],
})
export class EditservicePage implements OnInit {

  serviceName: string;
  serviceDescription: string;
  serviceDuration: number;
  serviceActive: boolean;
  servicePrice: number;
  id: string;

  constructor(
    private route: ActivatedRoute,
    private toastCtrl: ToastController,
    private location:Location) { }

  ngOnInit() {

    this.route.paramMap.subscribe(paramMap => {
      if (paramMap.has('id')) {

        this.id = paramMap.get("id");
        this.getService(this.id)
        console.log(this.id)
        return;
      }
    })

  }



  getService(id: string) {

    firebase.firestore().collection("services").doc(id).get().then(data => {
      if (data) {
        this.serviceName = data.data().serviceName,
          this.serviceDescription = data.data().serviceDescription,
          this.serviceDuration = data.data().serviceDuration,
          this.serviceActive = data.data().serviceActive,
          this.servicePrice = data.data().servicePrice
        console.log(this.serviceName)

      } else {
        // this.signup();
      }
    }).catch(err => {

    })
  }

  editService() {
    firebase.firestore().collection("services").doc(this.id).set({
      serviceName: this.serviceName,
      serviceDescription: this.serviceDescription,
      serviceDuration: this.serviceDuration,
      serviceActive: true,
      servicePrice: this.servicePrice,

    }, { merge: true })
      .then(async doc => {
        console.log("dsfsfsfd")
        const toast = await this.toastCtrl.create({
          message: "Service " + this.serviceName + " updated successfully",
          duration: 3000,
          position: 'top'
        });
        toast.present();

      }).catch(async err => {

        const toast = await this.toastCtrl.create({
          message: err.mesage,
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
