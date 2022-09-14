import { Component, OnInit } from '@angular/core';
import firebase from 'firebase/app';
import { DatePipe } from '@angular/common';
import * as moment from 'moment';
import 'moment-timezone';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {
  public folder: string;
  bookingList = [];
  uid: string;

  constructor(private datePipe: DatePipe) { }

  ngOnInit() {

    firebase.auth().onAuthStateChanged((user) => {
      if (user) {

        this.uid = user.uid
        this.getbookingList()
      }

    });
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


  transformDate(date) {

    return moment.utc(date.toDate()).local().format('YYYY-MM-DD hh:mm A')
  }


  // return this.datePipe.transform(date, 'yyyy-MM-dd');

}
