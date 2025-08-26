import { OrderRepository } from './../model/order.repository';
import { Order } from './../model/order.model';
import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

// import { Validators } from '@angular/forms'; --job is to provide validation

@Component({
  selector: 'checkout',
  templateUrl: 'checkout.component.html',
  styleUrls: ['checkout.component.css'],
})
export class CheckOutComponent {
  orderSent: boolean = false;
  submitted: boolean = false;
  errorMessage: any;

  constructor(public repository: OrderRepository, public order: Order) {} //cart details and form details
  submitOrder(form: NgForm) {
    this.submitted = true;
    if (form.valid) {
      this.repository
        .saveOrder(this.order)

        .subscribe({
          next: (order) => {
            this.order.clear();
            this.orderSent = true;
            this.submitted = false;
          },
          error: (error) => {
            //error callback

            console.error('error caught in component ');
            this.errorMessage = error;
            console.log('http error handling' + this.errorMessage);
          },
          complete: () => {
            console.error('post operation done');
          },
        });
    }
  }
}
