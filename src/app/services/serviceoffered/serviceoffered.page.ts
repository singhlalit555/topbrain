import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ActionSheetController, PopoverController } from '@ionic/angular';
import firebase from 'firebase';
import { ServicemenuComponent } from 'src/app/component/servicemenu/servicemenu.component';


@Component({
  selector: 'app-serviceoffered',
  templateUrl: './serviceoffered.page.html',
  styleUrls: ['./serviceoffered.page.scss'],
})
export class ServiceofferedPage implements OnInit {
  serviceList = [];
  unsubscribe: any;
  uid: string;
  constructor(
    private popoverController: PopoverController,
    private router: Router) { }

  ngOnInit() {

    firebase.auth().onAuthStateChanged((user) => {
      if (user) {

        this.uid = user.uid
        console.log(this.uid)
      }

    });
  }

  ionViewDidLeave() {
    if (this.unsubscribe) {
      this.unsubscribe();

    }

  }

  ionViewDidEnter() {
    this.getServices();
  }

  ngOnDestroy() {
    if (this.unsubscribe) {
      this.unsubscribe();

    }
  }

  navigate(url) {

    this.router.navigateByUrl(url);


  }




  getServices() {

    if (this.unsubscribe) {
      this.unsubscribe();

    }

    console.log("this.getServices")
    this.serviceList = [];

    let query = firebase.firestore().collection("services").where("serviceOwnerUID", "==", this.uid);

    this.unsubscribe = query.onSnapshot(snapshot => {

      let changedDocs = snapshot.docChanges();
      changedDocs.forEach(change => {


        if (change.type == "removed") {
          console.log("removed")
          for (let i = 0; i < this.serviceList.length; i++) {
            if (this.serviceList[i].id == change.doc.id) {
              this.serviceList.splice(i, 1)

            }
          }
        }
      }
      )

    });
    query.get()
      .then(docs => {

        if (docs.size >= 0) {

          docs.forEach(doc => {
            this.serviceList.push(doc);
            console.log(this.serviceList)

          })



        } else {


        }


      }).catch(err => {
        // console.log(err)
      })

  }

  async presentPopover(e: Event, id: string) {
    console.log(id)
    const popover = await this.popoverController.create({
      component: ServicemenuComponent,
      event: e,
      mode: 'ios',
      componentProps: {
        id: id
      }
    });

    await popover.present();

    const { role } = await popover.onDidDismiss();
    // this.roleMsg = `Popover dismissed with role: ${role}`;

  }


}
