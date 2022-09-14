import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Platform } from '@ionic/angular';
import firebase from 'firebase/app';
import * as moment from 'moment';
import 'moment-timezone';
// import { google } from 'googleapis';
// const calendar = google.calendar('v3');
declare var gapi: any;

@Component({
  selector: 'app-booking',
  templateUrl: './booking.page.html',
  styleUrls: ['./booking.page.scss'],
})
export class BookingPage implements OnInit {

  userName: string = "";
  profile: any;
  photoURL: string = "";
  displayName: string = "";
  bio: string = "";
  headline: string = "";
  daysList = [];
  isAvail: boolean;
  uid: string;
  availSlots = [];
  selectedDate: Date;
  selectedTime: string;
  serviceID: string;

  serviceName: string;
  serviceDescription: string;
  serviceDuration: number;
  serviceActive: boolean;
  servicePrice: number;
  id: string;
  bookingList = [];
  email: string;
  constructor(
    private route: ActivatedRoute,
    private platform: Platform,
    private router: Router) {

    this.route.paramMap.subscribe(paramMap => {
      if (!paramMap.has('username')) {
        // this.navCtrl.navigateBack('/tabs/home/feed');
        return;
      }
      this.userName = paramMap.get("username");
      this.serviceID = paramMap.get("serviceID");
      console.log(this.serviceID)



    })
  }

  start() {
    // gapi.client.init({
    //   clientId: '27539924291-npvll5mm442g2sg1oier3nv9lqhlv2kr.apps.googleusercontent.com',
    //   scope: 'https://www.googleapis.com/auth/calendar',
    //   plugin_name: "myApp"
    // });

    gapi.auth2.authorize({
      client_id: '27539924291-npvll5mm442g2sg1oier3nv9lqhlv2kr.apps.googleusercontent.com',
      immediate: true,
      scope: 'https://www.googleapis.com/auth/calendar',
      plugin_name: "myApp"
    }, res => {
      console.log(res)
      gapi.auth.setToken({
        access_token: res.access_token
      });
    })

    gapi.client.setApiKey('AIzaSyAnjLg4D1ybLTVWccP56homsAPvdz74F5U');

    gapi.client.load('calendar', 'v3',
      () => {
        const event = {
          'summary': 'Google I/O 2015',
          'location': '800 Howard St., San Francisco, CA 94103',
          'description': 'A chance to hear more about Google\'s developer products.',
          'start': {
            'dateTime': '2022-09-28T09:00:00-07:00',
            'timeZone': 'America/Los_Angeles'
          },
          'end': {
            'dateTime': '2022-09-27T17:00:00-07:00',
            'timeZone': 'America/Los_Angeles'
          },
          'attendees': [
            { 'email': 'singhlalit555@gmail.com' }],

        }
        console.log(gapi)
        const request = gapi.client.calendar.events.list({
          'calendarId': '4mlhkriu233qr5lab991trp0hg@group.calendar.google.com',
          'resource': event
        });

        request.execute(function (event) {
          console.log(event);
        });
      })

    // 
    //  this.loadCalendarApi();
  }



  ngOnInit() {

    // gapi.load('client:auth2', this.start);

    this.getUserDetails();
    this.getService(this.serviceID)
  }

  ionViewDidLoad() {

    this.platform.ready().then(() => {

    });

  }


  async getUserDetails() {
    this.userName = this.userName.toLowerCase()
    firebase.firestore().collection("users").where("userName", "==", "qtometa").get().then(profile => {
      console.log(profile)
      if (profile.docs.length > 0) {
        this.profile = profile.docs[0].data()
        this.photoURL = this.profile.photoURL
        this.displayName = this.profile.displayName
        this.bio = this.profile.bio
        this.headline = this.profile.headline,
          this.uid = profile.docs[0].id

        console.log(this.uid)
        this.getSchedule();
        this.getbookingList();


        // console.log(this.profile.displayName)
      }
    }
    ).catch(err => {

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



  isWeekday = (dateString: string) => {

    const date = new Date(dateString);
    const utcDay = date.getUTCDay();

    let flag: boolean;
    // console.log(utcDay)
    this.daysList.forEach(element => {
      if (utcDay == element.dayNum) {
        this.isAvail = element.isAvail;
        // console.log(this.isAvail)


      }

    });
    return this.isAvail;
    // return utcDay !== 0 && utcDay !== 6;
  };


  createTimeslots(openTime, closeTime, slotInterval) {

    openTime = moment(openTime, "hh:mm A").format("HH:mm")
    closeTime = moment(closeTime, "hh:mm A").format("HH:mm")

    let startTime;
    startTime = moment(openTime, "HH:mm");
    const EcurrentHour = startTime.format("HH");

    let endTime;
    endTime = moment(closeTime, "HH:mm")
    let currentHour = endTime.format("HH");
    console.log("currentHour" + currentHour)
    if ((currentHour >= 0 && currentHour < 11) && !(EcurrentHour >= 0 && EcurrentHour < 11)) {
      console.log("inside log")
      endTime = moment(closeTime, "HH:mm").add(1, "days")
      // return "Good Morning";
    }

    console.log(currentHour)
    console.log(startTime)
    console.log(endTime)



    while (startTime < endTime) {

      this.availSlots.push(startTime.format("hh:mm A"));

      startTime.add(slotInterval, 'minutes');

    }
    console.log(this.selectedDate)
    let bookingTime
    let bookingDate
    for (var i = 0, len = this.bookingList.length; i < len; i++) {
      bookingTime = moment.utc(this.bookingList[i].data().created.toDate()).local().format('hh:mm A')
      bookingDate = moment.utc(this.bookingList[i].data().created.toDate()).local().format('YYYY-MM-DD')
      console.log(bookingTime)
      console.log(bookingDate);
      console.log("inside loop" + this.bookingList[i].data().bookingDate)
      if (this.selectedDate == bookingDate) {
        const userTimeZone = moment.tz.guess()

        console.log("inside loop")
        for (var j = 0, len2 = this.availSlots.length; j < len2; j++) {
          if (bookingTime === this.availSlots[j]) {
            this.availSlots.splice(j, 1);
            len2 = this.availSlots.length;
          }
        }
      }
    }


    console.log(this.availSlots);

  }

  getbookingList() {

    this.bookingList = [];
    console.log(this.uid)
    let query = firebase.firestore().collection("booking").where("serviceOwnerUID", "==", this.uid);
    query.get().then(docs => {

      if (docs.size > 0) {
        docs.forEach(data => {
          this.bookingList.push(data);
        })
        console.log(this.bookingList)
      }
    }).catch(err => {
    })

  }


  doSomething(event) {

    this.availSlots = [];
    this.selectedDate = event.detail.value.split('T')[0]
    const date = moment(this.selectedDate); // Thursday Feb 2015
    const dow = date.day();

    console.log(this.daysList)

    this.daysList.forEach(element => {

      if (element.dayNum == dow) {
        console.log(element.dayNum)
        element.slots.forEach(slot => {
          console.log(slot.startTime)
          let startTime;
          let endTime;
          const providerSTMoment = moment.tz(slot.startTime, 'hh:mm A', 'America/New_York');
          startTime = providerSTMoment.utc().format("hh:mm: A")
          const providerETMoment = moment.tz(slot.endTime, 'hh:mm A', 'America/New_York');
          endTime = providerETMoment.utc().format("hh:mm: A")
          const userTimeZone = moment.tz.guess()
          startTime = providerSTMoment.tz(userTimeZone).format("hh:mm: A");
          endTime = providerETMoment.tz(userTimeZone).format("hh:mm: A");
          console.log(startTime)
          console.log(endTime)
          this.createTimeslots(startTime, endTime, this.serviceDuration)

        });

      }

    });
  }


  getSchedule() {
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



  navigate(url) {

    this.router.navigateByUrl(url);

  }

}


