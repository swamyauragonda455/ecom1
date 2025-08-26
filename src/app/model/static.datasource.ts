import { Injectable } from '@angular/core';
import { Product } from './product.model';
import { Observable, from } from 'rxjs';

@Injectable() // it means soemthing that can be injected as the dependency
export class StaticDataSource {
  private products: Product[] = [
    new Product(1, 'product1', 'category1', 'product(category1)', 100),
    new Product(2, 'product2', 'category1', 'product(category2)', 100),
    new Product(3, 'product3', 'category1', 'product(category3)', 100),
    new Product(4, 'product4', 'category1', 'product(category4)', 100),
    new Product(5, 'product5', 'category1', 'product(category5)', 100),

    new Product(6, 'product6', 'category2', 'product(category6)', 100),
    new Product(7, 'product7', 'category2', 'product(category7)', 100),
    new Product(8, 'product8', 'category2', 'product(category8)', 100),
    new Product(9, 'product9', 'category2', 'product(category9)', 100),
    new Product(10, 'product10', 'category2', 'product(category10)', 100),

    new Product(11, 'product11', 'category3', 'product(category11)', 100),
    new Product(12, 'product12', 'category3', 'product(category12)', 100),
    new Product(13, 'product13', 'category3', 'product(category13)', 100),
    new Product(14, 'product14', 'category3', 'product(category14)', 100),
    new Product(15, 'product15', 'category3', 'product(category15)', 100),
  ];

  getProducts(): Observable<Product[]> {
    // publih..
    return from([this.products]); //state change
  }
}
//the from operator in rxjs mointors the array for a state change
