import { Injectable } from '@angular/core';
import { Plugins } from '@capacitor/core'
import { UserData } from './user.model';
import { BehaviorSubject, from } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import firebase from 'firebase';
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private _userData = new BehaviorSubject<UserData>(null);
  full_name: string = "";
  user_Id: string = "";
  plan_Type: string = "";
  firstTime: boolean;
  constructor() { }


  getProfile(uid: string) {
    console.log(uid)
    let query = firebase.firestore().collection("users").where("owner", "==", uid);
    query.get().then(docs => {
      if (docs.size >= 0) {
        docs.forEach(doc => {
          this.user_Id = doc.id
          this.full_name = doc.data().full_name
          console.log(this.user_Id)

        })
        this.storeAuthData(this.user_Id, uid, "");

      }

    }).catch(err => {
      console.log(err);

    })
  }

  get planType() {
    return this._userData.asObservable().pipe(
      map(user => {
        if (user) {
          return user.planType;
        } else {
          return null;
        }
      })
    );
  }

 


  // getStoredData() {
  //   return from(Plugins.Storage.get({ key: 'userData' })).pipe(
  //     map(storedData => {
  //       if (!storedData || !storedData.value) {
  //         return null;
  //       }
  //       const parsedData = JSON.parse(storedData) as {
  //         userId: string;
  //         uid: string;
  //         planType: string

  //       };

  //       const user = new UserData(
  //         parsedData.userId,
  //         parsedData.uid,
  //         parsedData.planType

  //       );
  //       return user;
  //     }), tap(user => {
  //       if (user) {
  //         this._userData.next(user);

  //       }
  //     }), map(user => {
  //       return !!user;
  //     })
  //   );
  // }


  storeAuthData(user_Id: string, uid: string, planType: string) {

    console.log("gdfgd")

    const data = JSON.stringify({ userId: user_Id, uid: uid, planType: planType });
    Plugins.Storage.set({ key: 'userData', value: data });
    const user = new UserData(user_Id, uid, planType);
    this._userData.next(user)

  }

  saveFirstTimeLoad(): void {
    Plugins.storage.set('firstTime', true);
  }

  isFirstTimeLoad(): void {
    Plugins.Storage.get({ key: 'firstTime' }).then((result) => {
      if (result != null) {
        this.firstTime = false;
      }
      else {
        this.firstTime = true;
      }
    })
  }




}
