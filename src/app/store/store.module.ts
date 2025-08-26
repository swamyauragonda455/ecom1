import { FormsModule } from '@angular/forms';
import { CheckOutComponent } from './checkout.component';

import { CartDetailComponent } from './cartdetail.component';
import { CartSummaryComponent } from './cartsummary.component';
import { ModelModule } from './../model/model.module';
import { BrowserModule } from '@angular/platform-browser';
import { StoreComponent } from './store.component';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

@NgModule({
  imports: [BrowserModule, ModelModule, RouterModule, FormsModule], //for security
  declarations: [
    StoreComponent,
    CartSummaryComponent,
    CartDetailComponent,
    CheckOutComponent,
  ], //REGISTRATION AND LAUNCHING
  exports: [StoreComponent, CartDetailComponent, CheckOutComponent], // sharing /exposing components across modules /injector
})
export class StoreModule {}
