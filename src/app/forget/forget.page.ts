import { Component, OnInit } from '@angular/core';
import { LoadingController, AlertController } from '@ionic/angular';
import firebase from 'firebase'; 
// require('firebase/firestore')
// require('firebase/auth')

@Component({
  selector: 'app-forget',
  templateUrl: './forget.page.html',
  styleUrls: ['./forget.page.scss'],
})
export class ForgetPage implements OnInit {
  isLoading = false;
  showMessage = false;
  email: string = ""


  constructor(

    private loadingCtrl: LoadingController,
    private alertCtrl: AlertController,) { }

  ngOnInit() {
  }

  resetPassword() {
    this.isLoading = true;
    this.loadingCtrl
      .create({ keyboardClose: true, message: 'Sending email...' })
      .then(loadingEl => {
        loadingEl.present();
        var auth = firebase.auth();

        auth.sendPasswordResetEmail(this.email).then(res => {
          this.isLoading = false;
          this.showMessage = true;
          this.email = "";
          loadingEl.dismiss();


          this.showAlert("Email Sent", "Instructions to reset your password have been emailed to you.");
        }).catch((error) => {
          this.email = "";
          loadingEl.dismiss();
          const code = error.message;
          let header = "Email verification failed"
          let message = 'Could not sent verification email, please try again.';
          if (code === 'EMAIL_NOT_FOUND') {
            message = 'There is no user record corresponding to this entered email.';
          }
          this.showAlert(header, message);
        }
        )
      })
  }


  showAlert(header: string, message: string) {
    this.alertCtrl
      .create({
        header: header,
        message: message,
        buttons: ['Okay']
      })
      .then(alertEl => alertEl.present());
  }
}