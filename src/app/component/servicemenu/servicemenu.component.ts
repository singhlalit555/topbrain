import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController, NavParams, PopoverController, ToastController } from '@ionic/angular';
import firebase from 'firebase/app';
@Component({
  selector: 'app-servicemenu',
  templateUrl: './servicemenu.component.html',
  styleUrls: ['./servicemenu.component.scss'],
})
export class ServicemenuComponent implements OnInit {
  id: string;

  constructor(private navParams: NavParams,
    private popoverController: PopoverController,
    private router: Router,
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController) { }

  ngOnInit() {

    this.id = this.navParams.get('id');
    console.log(this.id)
  }

  navigate(url) {

    this.router.navigateByUrl(url);
  }




  deleteService() {


    this.loadingCtrl.create({ message: 'Deleting...' }).then(loadingEl => {
      loadingEl.present();
      firebase.firestore().collection("services").doc(this.id).delete().then(async d => {
        loadingEl.dismiss();
        this.DismissClick();


      }).catch(async err => {

        loadingEl.dismiss();

      })

    })
  }


  editService(url) {
    this.router.navigateByUrl(url);
    this.DismissClick()
  }



  async DismissClick() {
    await this.popoverController.dismiss();
  }

  disableService() {
    firebase.firestore().collection("services").doc(this.id).set({

      serviceActive: false,

    }, { merge: true })
      .then(async doc => {
        console.log("dsfsfsfd")
        const toast = await this.toastCtrl.create({
          message: "Service de-activated successfully",
          duration: 3000,
          position: 'top'
        });
        this.DismissClick()
        toast.present();


      }).catch(async err => {

        const toast = await this.toastCtrl.create({
          message: err.mesage,
          duration: 3000,
          position: 'top'
        });
        this.DismissClick()
        toast.present();

      })

  }

}
