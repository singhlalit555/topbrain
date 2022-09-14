import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ServiceofferedPageRoutingModule } from './serviceoffered-routing.module';

import { ServiceofferedPage } from './serviceoffered.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ServiceofferedPageRoutingModule
  ],
  declarations: [ServiceofferedPage]
})
export class ServiceofferedPageModule {}
