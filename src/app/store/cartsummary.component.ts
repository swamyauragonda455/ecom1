import { Cart } from './../model/card.model';
import { Component } from '@angular/core';

@Component({
  selector: 'cart-summary',
  templateUrl: './cartsummary.component.html',
})
export class CartSummaryComponent {
  constructor(public cart: Cart) {}
}
