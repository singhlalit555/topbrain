import { Component, OnInit } from '@angular/core';
import { ToastController, AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import firebase from 'firebase/app';
import { AuthService } from './auth.service';


@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  email: string;
  password: string;
  uid: string;
  // full_name: string = "";
  displayName: string = "";
  userName: string = "";
  photoURL: string = "";
  usereExist: boolean

  constructor(private router: Router,
    private toastCtrl: ToastController,
    private authServ: AuthService,


    private alertCtrl: AlertController) { }

  ngOnInit() {
    firebase.auth().onAuthStateChanged((user) => {

      if (user) {
        this.router.navigateByUrl('/folder');

      }
    });
  }


  login() {
    firebase.auth().signInWithEmailAndPassword(this.email, this.password)
      .then(async user => {
        console.log(user.user.displayName);

        if (user.user.emailVerified) {
          // this.fcmService.initPush();
          this.uid = user.user.uid

          this.getUserDetails(user.user.uid)
          const toast = await this.toastCtrl.create({
            message: 'Welcome ' + user.user.displayName,
            duration: 3000,
          });

          toast.present();

        }
        else {
          user.user.sendEmailVerification().then(function () {
            // Email sent.
          }).catch(function (error) {
            // console.log(error)

          });
          this.showAlert("Please verify email and login.", "Verify Email");
          firebase.auth().signOut();
        }

        this.router.navigateByUrl("/folder");

      }).catch(async err => {
        // console.log(err);
        const toast = await this.toastCtrl.create({
          message: err.message,
          duration: 3000,
        });
        toast.present();

      })
  }



  signWithGoogle() {
    console.log("signWithGoogle");
    const googleAuth =
      new firebase.auth.GoogleAuthProvider();
    firebase.auth().signInWithPopup(googleAuth)
      .then(async data => {
        this.getUserDetails(data.user.uid)
        if (!this.usereExist) {
          this.addUsers(data.user, data.user.uid)
        }
        this.router.navigateByUrl("/folder");

      }).catch(async err => {
        // console.log(err);
        const toast = await this.toastCtrl.create({
          message: err.message,
          duration: 3000,
        });
        toast.present();

      })

    // using the object we will authenticate the user.
    // firebase.auth().signInWithPhoneNumber("+1 437-971-6530",recaptchaVerifier);
  }

  signWithFB() {
    console.log("signWithFB");
    const fbAuth =
      new firebase.auth.FacebookAuthProvider();

    firebase.auth().signInWithPopup(fbAuth)
      .then(async data => {
        this.getUserDetails(data.user.uid)
        if (!this.usereExist) {
          this.addUsers(data.user, data.user.uid)
        }

        console.log(data.user.displayName);
        this.router.navigateByUrl("/folder");

      }).catch(async err => {
        // console.log(err);
        const toast = await this.toastCtrl.create({
          message: err.message,
          duration: 3000,
        });
        toast.present();

      })

    // using the object we will authenticate the user.
    // firebase.auth().signInWithPhoneNumber("+1 437-971-6530",recaptchaVerifier);
  }



  addUsers(user: any, uid: string) {
    const tempIndex = user.email.indexOf("@");
    this.userName = user.email.substring(0, tempIndex);
    console.log(user.displayName)
    if (user.displayName) {
      this.displayName = user.displayName;
      console.log(user.displayName)
    }

    if (user.photoURL) {
      this.photoURL = user.photoURL;
      console.log(user.photoURL)
    }
    console.log("hgjkhgkjh" + user.email)
    firebase.firestore().collection("users").doc(uid).set({
      userName: this.userName.toLowerCase(),
      displayName: this.displayName,
      photoURL: this.photoURL,
      agreement: true,
    }).then(async (doc) => {

    }).catch(async (err) => {

    });

  }



  getUserDetails(uid: string,) {


    firebase.firestore().collection("users").doc(uid).get().then(docs => {

      if (docs) {
        this.usereExist = true
        let displayName = docs.data().displayName
        let planType = docs.data().planType
        this.authServ.storeAuthData(displayName, uid, planType);
      } else {
        // this.signup();
      }
    }).catch(err => {

    })
  }


  gotoSignup() {

    this.router.navigateByUrl("/signup");
  }

  private showAlert(message: string, header: string) {
    this.alertCtrl
      .create({
        header: header,
        message: message,
        buttons: [{
          text: "Okay",
          handler: () => {
            this.router.navigateByUrl("/login");
          }
        }]
      })
      .then(alertEl => alertEl.present());

  }




}
