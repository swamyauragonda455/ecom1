import { Injectable } from '@angular/core';
import { Cart } from './card.model';

@Injectable()
export class Order {
  public id?: number;
  public name?: string;
  public address?: string;
  public city?: string;
  public state?: string;
  public zip?: string;
  public country?: string;
  public shipped?: boolean = false;

  constructor(public cart: Cart) {}
  clear() {
    this.id = undefined;
    this.name = this.address = this.city = undefined;
    this.state = this.country = this.zip = undefined;
    this.shipped = false;
    this.cart.clear();
  }
}
