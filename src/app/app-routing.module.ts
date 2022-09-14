import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './login/auth.guard';

const routes: Routes = [
  {

    path: '',
    loadChildren: () => import('./index/index.module').then(m => m.IndexPageModule),


  },
  {
    path: 'folder',
    loadChildren: () => import('./folder/folder.module').then(m => m.FolderPageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then(m => m.LoginPageModule)
  },
  {
    path: 'forget',
    loadChildren: () => import('./forget/forget.module').then(m => m.ForgetPageModule)
  },
  {
    path: 'signup',
    loadChildren: () => import('./signup/signup.module').then(m => m.SignupPageModule)
  }
  ,
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then(m => m.HomePageModule),
    canActivate: [AuthGuard]
  },

  {
    path: 'index',
    loadChildren: () => import('./index/index.module').then(m => m.IndexPageModule)
  }
  ,
  {
    path: ':username',
    // loadChildren: () => import('./userview/userview.module').then(m => m.UserviewPageModule),
    children: [
      {
        path: '',

        loadChildren: () => import('./userview/userview.module').then(m => m.UserviewPageModule),
      },


      {
        path: ':serviceID',
        children: [{

          path: '',
          loadChildren: () => import('./bookingcomp/booking/booking.module').then(m => m.BookingPageModule)
        },
        {
          path: ':bookingDate',
          loadChildren: () => import('./bookingcomp/addbooking/addbooking.module').then(m => m.AddbookingPageModule)
        }
        ]


      }
    ]
  }


];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
