import { Component, OnInit } from '@angular/core';
import { NavController, AlertController, ToastController } from '@ionic/angular';
import firebase from 'firebase';
import { Router } from '@angular/router';
import { Plugins } from '@capacitor/core'


const { Browser } = Plugins;



@Component({
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
})
export class SignupPage implements OnInit {
  displayName: string = "";
  email: string = "";
  password: string = "";
  userName: string = "";
  isUserExist = false;
  agree: boolean;
  photoURL = ""
  keywords: any[] = [];
  actionCodeSettings: any;

  constructor(
    private toastCtrl: ToastController,
    private alertCtrl: AlertController,
    private router: Router
  ) { }

  ngOnInit() {
  }

  signup() {

    firebase.auth().createUserWithEmailAndPassword(this.email, this.password)
      .then(data => {
        this.addUsers(data.user, data.user.uid);
        let newUser: firebase.User = data.user;
        newUser.updateProfile({
          displayName: this.displayName,
        }).then(res => {
          this.actionCodeSettings = {
            url: "https://stockaro.com",
            iOS: {
              bundleId: 'com.example.ios'
            },
            android: {
              packageName: 'com.qtonomy.stockaro',
              installApp: true,
              minimumVersion: '1.0'
            },
            handleCodeInApp: true
          };
          newUser.sendEmailVerification().then(function () {
            // Email sent.
          }).catch(function (error) {
            console.log(error)
            firebase.auth().signOut();
          });
          // this.dataService.addtoWatchList("VLDTnJgnooJtVSSqkynz", "HDFCBANK", "HDFC Bank Limited");
          // this.dataService.addtoWatchList("CD7ZVB1EbU5di0F4fl2j", "TCS", " Tata Consultancy Services Limited")
          firebase.auth().signOut();

          this.showAlert("Your account has been created and email sent for verification, please verify and login back.", "Account Created!!")

        }).catch(err => {
          console.log(err);
        })

      }).catch(async err => {
        console.log(err);
        const toast = await this.toastCtrl.create({
          message: err.message,
          duration: 3000,
        });
        toast.present();

      });
  }



  signWithGoogle() {
    console.log("signWithGoogle");
    const googleAuth = new firebase.auth.GoogleAuthProvider();
    firebase.auth().signInWithPopup(googleAuth)
      .then(async data => {
        console.log(data.user.uid);
        this.addUsers(data.user, data.user.uid);
        this.router.navigateByUrl("/home");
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
        console.log(data.user.displayName);
        this.addUsers(data.user, data.user.uid);
        this.router.navigateByUrl("/home");

      }).catch(async err => {
        // console.log(err);
        const toast = await this.toastCtrl.create({
          message: err.message,
          duration: 3000,
        });
        toast.present();

      })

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
      email: this.email,
      photoURL: this.photoURL,
      agreement: true,
      // badgeCount: 0,
      // bio: "",
      // photoURL: "",
      // planType: "",
      // created: firebase.firestore.FieldValue.serverTimestamp()
    }).then(async (doc) => {

    }).catch(async (err) => {

    });

  }

  // getUsers() {
  //   this.userName = this.userName.toLowerCase()
  //   firebase.firestore().collection("users").where("owner_name", "==", this.userName).get().then(data => {

  //     if (data.docs.length > 0) {
  //       this.isUserExist = true

  //       this.showAlert("User name already exits, please try a different one!!", "User Name Exists")

  //     } else {
  //       this.signup();
  //     }


  //   }).catch(err => {

  //   })
  // }


  navigate(url) {

    this.router.navigateByUrl(url);

  }

  // async onPrivacy() {
  //   const modal = await this.modalCtrl.create({
  //     component: PrivacyPage,
  //     componentProps: {
  //       from: "signup"
  //     },
  //     cssClass: 'my-custom-class',
  //     swipeToClose: true,
  //     presentingElement: this.routerOutlet.nativeEl
  //   });
  //   return await modal.present();

  // }

  private showAlert(message: string, header: string) {
    this.alertCtrl
      .create({
        header: header,
        message: message,
        buttons: [{
          text: "Ok",
          handler: () => {
            this.router.navigateByUrl("/tabs/home/discover");
          }

        }]
      })
      .then(alertEl => alertEl.present());

  }

  async openLink(url: string) {
    await Browser.open({ url: url });

  }


}
