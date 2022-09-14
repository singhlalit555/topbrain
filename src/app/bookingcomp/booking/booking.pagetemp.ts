import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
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
  serviceID: string;

  serviceName: string;
  serviceDescription: string;
  serviceDuration: number;
  serviceActive: boolean;
  servicePrice: number;
  id: string;
  constructor(private route: ActivatedRoute, private platform: Platform) {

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


  test() {

    var event = {
      'summary': 'Google I/O 2015',
      'location': '800 Howard St., San Francisco, CA 94103',
      'description': 'A chance to hear more about Google\'s developer products.',
      'start': {
        'dateTime': '2022-05-28T09:00:00-07:00',
        'timeZone': 'America/Los_Angeles'
      },
      'end': {
        'dateTime': '2022-05-27T17:00:00-07:00',
        'timeZone': 'America/Los_Angeles'
      },
      'recurrence': [
        'RRULE:FREQ=DAILY;COUNT=2'
      ],
      'attendees': [
        { 'email': 'singhlalit555@gmail.com' },
        { 'email': 'singhlalit555@gmail.com' }
      ],
      'reminders': {
        'useDefault': false,
        'overrides': [
          { 'method': 'email', 'minutes': 24 * 60 },
          { 'method': 'popup', 'minutes': 10 }
        ]
      }
    };


  }
  // initClient() {
  //   gapi.client.init({
  //     apiKey: API_KEY,
  //     clientId: CLIENT_ID,
  //     discoveryDocs: DISCOVERY_DOCS,
  //     scope: SCOPES
  //   }).then(() => {
  //     console.log('gapi.client.init successful');
  //   }, (error) => {
  //     console.error('gapi.client.init failed: ', error.details);
  //   });
  // }
  //  start() {
  //   gapi.client.init({
  //     'client_id': '27539924291-npvll5mm442g2sg1oier3nv9lqhlv2kr.apps.googleusercontent.com',
  //     'scope': 'scope',
  //     'immediate': true,
  //     discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/gmail/v1/rest'],

  //   })
  //   gapi.auth.authorize(
  //     {
  //       'client_id': '27539924291-npvll5mm442g2sg1oier3nv9lqhlv2kr.apps.googleusercontent.com',
  //       'scope': 'scope',
  //       'immediate': true,
  //       discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/gmail/v1/rest'],
  //     }, authResult => {
  //       if (authResult && !authResult.error) {
  //         // gapi.client.load('gmail', 'v1', () => this.sendEmail());
  //         console.log(authResult)
  //       } else {
  //         console.log('Error in Load gmail');
  //         console.log(authResult)
  //       }
  //     });

  // };


  start() {
    // gapi.client.init({
    //   clientId: '27539924291-npvll5mm442g2sg1oier3nv9lqhlv2kr.apps.googleusercontent.com',
    //   scope: 'email',
    //   plugin_name: "myApp"
    // });

    gapi.auth2.authorize({
      client_id: '27539924291-npvll5mm442g2sg1oier3nv9lqhlv2kr.apps.googleusercontent.com',
      immediate: false,
      scope: 'https://www.googleapis.com/auth/calendar',
      plugin_name: "myApp"
    })


    // );
    // gapi.auth2.getAuthInstance().signIn();
    // var isSignedIn = gapi.auth2.getAuthInstance().isSignedIn.get();
    // console.log(isSignedIn)
    // const auth = gapi.auth2.authorize(
    //   {
    //     client_id: '27539924291-npvll5mm442g2sg1oier3nv9lqhlv2kr.apps.googleusercontent.com',
    //     scope: 'https://www.googleapis.com/auth/calendar',
    //     immediate: true,
    //     plugin_name: "myApp"
    //   })
    // console.log(auth)
    var event = {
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
      'recurrence': [
        'RRULE:FREQ=DAILY;COUNT=2'
      ],
      'attendees': [
        { 'email': 'singhlalit555@gmail.com' },
        { 'email': 'singhlalit555@gmail.com' }
      ],
      'reminders': {
        'useDefault': false,
        'overrides': [
          { 'method': 'email', 'minutes': 24 * 60 },
          { 'method': 'popup', 'minutes': 10 }
        ]
      }
    }

    // gapi.client.setApiKey('AIzaSyAnjLg4D1ybLTVWccP56homsAPvdz74F5U');
    // console.log(gapi.auth2.getAuthInstance().currentUser.get().getAuthResponse().id_token
    // )
    // gapi.auth2.getAuthInstance().currentUser.get().getAuthResponse().id_token

    gapi.auth.setToken({
      access_token: "ya29.a0AVA9y1tKEWoLPh-ni8IGToeYz_K3N3WYY66XnSZSGRSmY8k_1CuOEPqCX_p8-vBd_TguoFgaAzhwt1XhOzktyag27w5NvT5Rh0ZhxxRT-_HYlRm78dTEukdNTiOkYu51wJLtUwAlLBXZXFPy86E3Ifp4MM-FaCgYKATASAQASFQE65dr8Gl7Vt7CI5laJvK61vpNg-w0163"
  });

    gapi.client.load('calendar', 'v3',
      () => {
        console.log(gapi)
        const request = gapi.client.calendar.events.insert({
          'calendarId': 'primary',
          'resource': event
        });
        request.execute(function (event) {
          console.log(event);
        });
      })


    //  this.loadCalendarApi();
  }






  ngOnInit() {
    gapi.load('client:auth2', this.start);


    // console.log(calendar);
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
        console.log(this.isAvail)


      }

    });
    return this.isAvail;
    // return utcDay !== 0 && utcDay !== 6;
  };


  createTimeslots(openTime, closeTime, slotInterval) {

    openTime = moment(openTime, "h:mm A").format("HH:mm")
    closeTime = moment(closeTime, "h:mm A").format("HH:mm")
    //Format the time
    let startTime = moment(openTime, "HH:mm");
    //Format the end time and the next day to it 
    let endTime = moment(closeTime, "HH:mm");
    //Times
    //Loop over the times - only pushes time with 30 minutes interval
    while (startTime < endTime) {
      //Push times
      this.availSlots.push(startTime.format("hh:mm A"));
      //Add interval of 30 minutes
      startTime.add(slotInterval, 'minutes');

    }

    // this.startTime=this.allTimes[6]
    console.log(this.availSlots);

  }


  doSomething(event) {
    this.availSlots = [];
    console.log(event.detail.value); // 2019-04-22
    console.log(event); // 2019-04-22
    this.selectedDate = event.detail.value.split('T')[0]
    const date = moment(this.selectedDate); // Thursday Feb 2015
    const dow = date.day();
    console.log(dow);

    var time = '10:42 PM EDT';

    this.daysList.forEach(element => {
      // console.log(element.dayNum)
      if (element.dayNum == dow) {
        console.log(element.dayNum)
        element.slots.forEach(slot => {
          console.log(slot.startTime)
          console.log(slot.endTime)
          const providerSTMoment = moment.tz(slot.startTime, 'hh:mm a', 'America/New_York');
          slot.startTime = providerSTMoment.utc().format("hh:mm: A")
          // slot.startTime = providerSTMoment.tz('America/New_York').format("hh:mm: A")

          const providerETMoment = moment.tz(slot.endTime, 'hh:mm a', 'America/New_York');
          slot.endTime = providerETMoment.utc().format("hh:mm: A")
          // slot.endTime = providerETMoment.tz('America/New_York').format("hh:mm: A")

          // console.log('UTC', providerMoment.utc().format("hh:mm: A"));
          // // UTC 2019-04-12T22:00:00Z

          // console.log(providerMoment.tz('America/New_York').format("hh:mm: A"));
          // Europe/Berlin 2019-04-13T00:00:00+02:00
          // slot.startTime = moment(slot.startTime + "EDT", 'HH:mm A').tz("America/New_York").format("HH:mm: A");
          console.log(slot.startTime)
          console.log(slot.endTime)
          const userTimeZone = moment.tz.guess()
          console.log(userTimeZone)
          slot.startTime = providerSTMoment.tz(userTimeZone).format("hh:mm: A");
          // slot.endTime = moment(slot.endTime, 'HH:mm A').tz("America/New_York").format("HH:mm: A");
          slot.endTime = providerETMoment.tz(userTimeZone).format("hh:mm: A");
          console.log(slot.startTime)
          console.log(slot.endTime)
          this.createTimeslots(slot.startTime, slot.endTime, this.serviceDuration)

        });

      }

    });

    // tell moment how to parse the input string
    var momentObj = moment(time, 'HH:mm A').tz("America/New_York");
    console.log(momentObj.tz("America/New_York").format("HH:mm: A"))
    // var localTimeInMurica = momentObj.tz("EST");
    // console.log(localTimeInMurica.format("YYYY-MM-DD HH:mm:ss.SSS"))
    // momentObj.tz("America/New_York").format("YYYY-MM-DD HH:mm:ss.SSS");
    console.log(momentObj.tz("Asia/Kolkata").format("HH:mm: A"))

    // conversion
    var dateTime = momentObj.format('YYYY-MM-DDTHH:mm:ssZ');

    console.log(dateTime);
    // console.log('date', moment(date).format('YYYY-MM-DD')); // 2019-04-22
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


}
function appendPre(arg0: string) {
  throw new Error('Function not implemented.');
}

