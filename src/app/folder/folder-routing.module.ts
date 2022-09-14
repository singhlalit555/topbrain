import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FolderPage } from './folder.page';

const routes: Routes = [
  {
    path: '',
    component: FolderPage,
    children: [
      {
        path: '',

        loadChildren: () => import('../home/home.module').then(m => m.HomePageModule)
      },
      {
        path: 'home',

        loadChildren: () => import('../home/home.module').then(m => m.HomePageModule)
      },
      {
        path: "profile",
        loadChildren: () => import('../profile/profile.module').then(m => m.ProfilePageModule)
      },


      {
        path: "services",
        // loadChildren: () => import('../serviceoffered/serviceoffered.module').then(m => m.ServiceofferedPageModule),
        children: [
          {
            path: '',

            loadChildren: () => import('../services/serviceoffered/serviceoffered.module').then(m => m.ServiceofferedPageModule),
          },

          {
            path: 'addservice',

            loadChildren: () => import('../services/addservice/addservice.module').then(m => m.AddservicePageModule)
          },
          {
            path: 'editservice/:id',

            loadChildren: () => import('../services/editservice/editservice.module').then(m => m.EditservicePageModule)
          }
        ]

      }

      ,
      {
        path: "settings",
        loadChildren: () => import('../settings/settings.module').then(m => m.SettingsPageModule)
      },
      {
        path: 'calendar',
        loadChildren: () => import('../calendar/calendar.module').then(m => m.CalendarPageModule)
      },

      {
        path: '',
        redirectTo: '/folder/home',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '',
    redirectTo: '/folder/home',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FolderPageRoutingModule { }
