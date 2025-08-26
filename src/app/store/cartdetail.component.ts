import { ConnectionService } from './../model/connection.service';
import { Cart } from './../model/card.model';
import { Component } from '@angular/core';

@Component({
  selector: 'cart-detail',
  templateUrl: './cartdetail.component.html',
})
export class CartDetailComponent {
  public connected: boolean = true;
  constructor(public cart: Cart, private connection: ConnectionService) {
    this.connected = this.connection.connected;
    connection.Changes.subscribe((state) => (this.connected = state));
  }
}
