import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import firebase from 'firebase/app';
import * as moment from 'moment';
import 'moment-timezone';

@Component({
  selector: 'app-addbooking',
  templateUrl: './addbooking.page.html',
  styleUrls: ['./addbooking.page.scss'],
})
export class AddbookingPage implements OnInit {
  userName: string;
  serviceID: string;
  bookingDate: string;
  selectedDate: string;
  selectedTime: string;
  bookingDate1: string;
  serviceTakerName: string;
  serviceTakerEmail: string

  serviceName: string;
  serviceDescription: string;
  serviceDuration: number;
  serviceActive: boolean;
  servicePrice: number;
  serviceOwnerUID: string;
  serviceOwnerEmail: string;


  email: string
  photoURL: string = "";
  displayName: string = "";
  constructor(
    private route: ActivatedRoute,
    private router: Router) {

    this.route.paramMap.subscribe(paramMap => {
      if (!paramMap.has('username')) {
        // this.navCtrl.navigateBack('/tabs/home/feed');
        return;
      }
      this.userName = paramMap.get("username");
      this.serviceID = paramMap.get("serviceID");
      this.bookingDate = paramMap.get("bookingDate");
      this.selectedDate = this.bookingDate.split('T')[0]
      this.selectedTime = this.bookingDate.split('T')[1]

      this.bookingDate1 = new Date(moment.utc(this.selectedDate + " " + this.selectedTime).format("YYYY-MM-DD hh:mm A")).toDateString()
      this.bookingDate1 = this.bookingDate1 + " " + new Date(moment.utc(this.selectedDate + " " + this.selectedTime).format("YYYY-MM-DD hh:mm A")).toLocaleTimeString()
      // this.bookingDate1


    })
  }

  ngOnInit() {

    this.getService(this.serviceID)
  }


  getService(id: string) {

    firebase.firestore().collection("services").doc(id).get().then(data => {
      if (data) {
        this.serviceName = data.data().serviceName,
          this.serviceDescription = data.data().serviceDescription,
          this.serviceDuration = data.data().serviceDuration,
          this.serviceActive = data.data().serviceActive,
          this.servicePrice = data.data().servicePrice
        this.serviceOwnerUID = data.data().serviceOwnerUID
        this.getProfile(this.serviceOwnerUID)

        console.log(this.serviceOwnerUID)
        // this.addBooking();

      } else {
        // this.signup();
      }
    }).catch(err => {

    })
  }


  getProfile(id: string) {

    firebase.firestore().collection("users").doc(id).get().then(data => {
      if (data) {

        this.photoURL = data.data().photoURL,
          this.displayName = data.data().displayName,
          this.email = data.data().email

      } else {
        // this.signup();
      }
    }).catch(err => {

    })
  }


  addBooking() {
    firebase.firestore().collection("booking").add({
      serviceOwnerUID: this.serviceOwnerUID,
      serviceOwnerEmail: this.email,
      serviceOwneName: this.displayName,
      serviceID: this.serviceID,
      serviceName: this.serviceName,
      serviceDuration: this.serviceDuration,
      serviceTakerEmail: this.serviceTakerEmail,
      serviceTakerName: this.serviceTakerName,
      booking: new Date(moment.utc(this.selectedDate + " " + this.selectedTime).format("YYYY-MM-DD hh:mm A")),
      bookingDate: this.selectedDate,
      bookingTime: this.selectedTime,
      created: new Date(moment.utc(this.selectedDate + " " + this.selectedTime).format("YYYY-MM-DD hh:mm A"))


    }).then(async doc => {

    }).catch(err => {

    })

  }



}
