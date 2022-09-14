import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AddbookingPage } from './addbooking.page';

const routes: Routes = [
  {
    path: '',
    component: AddbookingPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AddbookingPageRoutingModule {}
