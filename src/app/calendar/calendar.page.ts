import { Component, OnInit } from '@angular/core';
import { ToastController } from '@ionic/angular';
import firebase from 'firebase/app';
import * as moment from 'moment';
import 'moment-timezone';


@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.page.html',
  styleUrls: ['./calendar.page.scss'],
})
export class CalendarPage implements OnInit {

  days = [
    {
      day: 'Monday', dayNum: 1, isAvail: true, slots:
        [
          { startTime: '10:00', EndTime: '14:00' },
        ]
    },


    {
      day: 'Tuesday', dayNum: 2, isAvail: true,
      slots:
        [
          { startTime: '10:00', EndTime: '14:00' },

        ]
    },
    {
      day: 'Wednesday', dayNum: 3, isAvail: false, slots:
        [
          { startTime: '10:00', EndTime: '14:00' },

        ]
    },
    {
      day: 'Thursday', dayNum: 4, isAvail: false, slots:
        [
          { startTime: '10:00', EndTime: '14:00' },

        ]
    },
    {
      day: 'Friday', dayNum: 5, isAvail: false, slots:
        [
          { startTime: '10:00', EndTime: '14:00' },

        ]
    },
    {
      day: 'Saturday', dayNum: 6, isAvail: false, slots:
        [
          { startTime: '10:00', EndTime: '14:00' },

        ]
    },
    {
      day: 'Sunday', dayNum: 0, isAvail: false, slots:
        [
          { startTime: '10:00', EndTime: '14:00' },

        ]
    },
  ];

  daysList = [];
  slots = [];
  allTimes = [];
  availSlots = [];
  uid: string;
  isAvail: boolean;
  selectedDate: Date;


  constructor(private toastCtrl: ToastController,) {

    //Data
    let x = {
      slotInterval: 30,
      openTime: ' 00:00',
      closeTime: '00:00'
    };

    //Format the time
    let startTime = moment(x.openTime, "hh:mm");

    //Format the end time and the next day to it 
    let endTime = moment(x.closeTime, "hh:mm").add(1, 'days');

    //Times


    //Loop over the times - only pushes time with 30 minutes interval
    while (startTime < endTime) {
      //Push times
      this.allTimes.push(startTime.format("hh:mm A"));
      //Add interval of 30 minutes
      startTime.add(x.slotInterval, 'minutes');

    }

    // this.startTime=this.allTimes[6]
    console.log(this.allTimes);

  }

  createTimeslots() {


    //Data
    let x = {
      slotInterval: 30,
      openTime: "00:00",
      closeTime: '24:00'
    };

    //Format the time
    let startTime = moment(x.openTime, "HH:mm");
    //Format the end time and the next day to it 
    let endTime = moment(x.closeTime, "HH:mm");
    //Loop over the times - only pushes time with 30 minutes interval
    while (startTime < endTime) {
      //Push times
      this.availSlots.push(startTime.format("hh:mm A"));
      //Add interval of 30 minutes
      startTime.add(x.slotInterval, 'minutes');

    }
  }


  ngOnInit() {
    firebase.auth().onAuthStateChanged((user) => {
      if (user) {
        this.uid = user.uid
        console.log(this.uid)
        // this.addService();
        this.getCalendar()
      }

    });


    this.createTimeslots();


  }




  addCalendar() {
    firebase.firestore().collection("calendar").doc(this.uid).set({
      uid: this.uid,
      days: this.days

    }).then(async doc => {

    }).catch(err => {

    })

  }


  updateCalendar() {
    firebase.firestore().collection("calendar").doc(this.uid).set({
      days: this.daysList

    }, { merge: true }).then(async doc => {
      const toast = await this.toastCtrl.create({
        message: "Availability updated successfully",
        duration: 3000,
        position: 'top'
      });
      toast.present();

    }).catch(async err => {

      const toast = await this.toastCtrl.create({
        message: err.message,
        duration: 3000,
      });
      toast.present();

    })

  }



  getCalendar() {
    this.daysList = [];
    firebase.firestore().collection("calendar").doc(this.uid).get().then(data => {
      if (data) {
        this.daysList = data.data().days
        // this.slots = data.data().days.slots
        console.log(this.daysList)


      } else {
        // this.signup();
      }
    }).catch(err => {

    })
  }

}
