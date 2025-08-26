import { AuthComponent } from './auth.component';
import { FormsModule } from '@angular/forms';
import { OrderTableComponent } from './ordertable.component';
import { ProductEditorComponent } from './producteditor.component';
import { ProductTableComponent } from './producttable.component';
// Admin Module

import { CommonModule } from '@angular/common';
import { AdminComponent } from './admin.component';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

let routing = RouterModule.forChild([
  { path: 'auth', component: AuthComponent },
  {
    path: 'main',
    component: AdminComponent,
    children: [
      { path: 'products/:x/:y', component: ProductEditorComponent },
      { path: 'products/:x', component: ProductEditorComponent },
      {
        path: 'products',
        component: ProductTableComponent,
      },
      {
        path: 'order',
        component: OrderTableComponent,
      },

      { path: '**', redirectTo: 'products' },
    ],
  },
  {
    path: '**',
    redirectTo: 'auth',
  },
]);

@NgModule({
  imports: [CommonModule, routing, FormsModule],
  exports: [],
  declarations: [
    AdminComponent,
    ProductTableComponent,
    ProductEditorComponent,
    OrderTableComponent,
    AuthComponent,
  ],
  providers: [],
})
export class AdminModule {}
