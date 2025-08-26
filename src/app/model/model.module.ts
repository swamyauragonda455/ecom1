import { ConnectionService } from './connection.service';
import { AuthService } from './auth.service';
import { OrderRepository } from './order.repository';
import { Cart } from './card.model';
import { RestDataSource } from './rest.datasource';
import { ProductRepository } from './product.repository';
import { StaticDataSource } from './static.datasource';
import { NgModule } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Order } from './order.model';

@NgModule({
  imports: [HttpClientModule],
  providers: [
    StaticDataSource,
    ProductRepository,
    Cart,
    Order,
    RestDataSource,
    OrderRepository,
    AuthService,
    ConnectionService,
    { provide: StaticDataSource, useClass: RestDataSource },
    //programtically swaps the staticdatasource with restdatasource from multiple instances present in the product repository
  ], //register and launch services  i.e injectables
})
export class ModelModule {} //currently its not in loading
