import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AddbookingPageRoutingModule } from './addbooking-routing.module';

import { AddbookingPage } from './addbooking.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AddbookingPageRoutingModule
  ],
  declarations: [AddbookingPage]
})
export class AddbookingPageModule {}
