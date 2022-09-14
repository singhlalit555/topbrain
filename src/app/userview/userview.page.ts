import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import firebase from 'firebase';

@Component({
  selector: 'app-userview',
  templateUrl: './userview.page.html',
  styleUrls: ['./userview.page.scss'],
})
export class UserviewPage implements OnInit {
  userName: string = "";
  profile: any;
  photoURL: string = "";
  displayName: string = "";
  linkedin: string;
  bio: string = "";
  headline: string = "";
  serviceList = [];
  uid: string;


  constructor(
    private route: ActivatedRoute,
    private router: Router,) { }

  ngOnInit() {

    this.route.paramMap.subscribe(paramMap => {
      if (!paramMap.has('username')) {
        // this.navCtrl.navigateBack('/tabs/home/feed');
        return;
      }
      this.userName = paramMap.get("username");
      console.log(this.userName)
      this.getUserDetails();


    })
  }

  getserviceList() {

    this.serviceList = [];
    console.log(this.uid)
    let query = firebase.firestore().collection("services").where("serviceOwnerUID", "==", this.uid).where("serviceActive", "==", true);
    query.get().then(docs => {

      if (docs.size > 0) {
        docs.forEach(data => {
          this.serviceList.push(data);

          console.log(this.serviceList[0])
        })

      }
    }).catch(err => {
    })

  }


  getUserDetails() {
    this.userName = this.userName.toLowerCase()
    firebase.firestore().collection("users").where("userName", "==", this.userName).get().then(data => {

      if (data.docs.length > 0) {
        console.log(data.docs)
        this.profile = data.docs[0].data()
        this.photoURL = this.profile.photoURL
        this.displayName = this.profile.displayName
        this.bio = this.profile.bio
        this.headline = this.profile.headline
        this.linkedin = this.profile.linkedin
        this.uid = data.docs[0].id
        this.getserviceList()

      } else {
        // this.signup();
      }


    }).catch(err => {

    })
  }




  navigate(url) {

    this.router.navigateByUrl(url);

  }

}
