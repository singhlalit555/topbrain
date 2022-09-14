import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ServiceofferedPage } from './serviceoffered.page';

const routes: Routes = [
  {
    path: '',
    component: ServiceofferedPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ServiceofferedPageRoutingModule {}
