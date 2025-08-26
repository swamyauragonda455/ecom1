import { Router } from '@angular/router';
import { Cart } from './../model/card.model';
import { Product } from './../model/product.model';
import { ProductRepository } from './../model/product.repository';
import { Component } from '@angular/core';

@Component({
  selector: 'store',
  templateUrl: 'store.component.html',
})
export class StoreComponent {
  public selectedCategory: string | undefined = undefined;
  // this state drives UI behaviour
  public productsPerPage: number = 4;
  public selectedPage: number = 1;

  constructor(
    private repository: ProductRepository,
    private cart: Cart,
    private router: Router
  ) {}
  get Products() {
    //get should have a return type (which return a computed propety)  and doesnt accept any arguments and they allow only data flow
    let pageIndex = (this.selectedPage - 1) * this.productsPerPage;

    return this.repository
      .getProducts(this.selectedCategory)
      .slice(pageIndex, pageIndex + this.productsPerPage);
  }

  get categories() {
    return this.repository.getCategories();
  }

  changeCategory(newCategory?: string) {
    //data flow from template to component
    this.changePage(1);
    return (this.selectedCategory = newCategory);
  }
  changePage(newPage: number) {
    this.selectedPage = newPage;
  }

  changePageSize(newSize: any) {
    this.productsPerPage = Number(newSize.value);
    this.changePage(1);
  }

  get PageNumber(): number[] {
    return Array(
      Math.ceil(
        this.repository.getProducts(this.selectedCategory).length /
          this.productsPerPage
      )
    )
      .fill(0)
      .map((x, i) => i + 1);
  }
  addProductToCart(product: Product) {
    // console.log(product);
    this.cart.addLine(product);
    this.router.navigateByUrl('/cart'); //hashbang
  }
}
