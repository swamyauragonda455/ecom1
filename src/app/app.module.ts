import { HttpInterceptorService } from './interceptor/httpinterceptor-service';
import { CheckOutComponent } from './store/checkout.component';

import { CartDetailComponent } from './store/cartdetail.component';
import { RouterModule } from '@angular/router';
import { StoreModule } from './store/store.module';
import { StoreComponent } from './store/store.component';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { StoreFirstGaurd } from './storefirstguard';
import { HTTP_INTERCEPTORS } from '@angular/common/http';

@NgModule({
  declarations: [
    //register component ,directive and pipes (non-services)
    AppComponent,
  ],
  imports: [
    //blocking script /preloading modules and wider scope and dependency modules

    BrowserModule,
    StoreModule,

    RouterModule.forRoot([
      //the forRoot method in the routerModule works as a rooter tree
      //router tree- contains router objects
      {
        path: 'cart', // path property in the router tree --tracks the browserurl state
        component: CartDetailComponent, // dilvers the appropriate component
        canActivate: [StoreFirstGaurd], //route guard
      },
      {
        path: 'store',
        component: StoreComponent,
        canActivate: [StoreFirstGaurd],
      },
      {
        path: 'checkout',
        component: CheckOutComponent,
        canActivate: [StoreFirstGaurd],
      },
      {
        path: 'admin',
        //component: CheckoutComponent,
        loadChildren: () =>
          // loading a lazy module
          import('./admin/admin.module').then((m) => m.AdminModule),
        // component:AdminComponent
        // canActivate: [StoreFirstGuard],
      },
      {
        //default route
        path: '**',
        redirectTo: '/store', //makes a state change in the browserurl state-- Hashbang
      },
    ]),
  ],
  providers: [
    StoreFirstGaurd,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpInterceptorService,
      multi: true,
    },
  ], // register and launch injectables (services)
  bootstrap: [AppComponent], //launch a root component
})
export class AppModule {} //srp(single responsibilty principle )-register and launch the root component
// root level entities should not try to interact with model level entity
