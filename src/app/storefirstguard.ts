import { Injectable } from '@angular/core';
import { StoreComponent } from './store/store.component';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

@Injectable()
export class StoreFirstGaurd {
  private firstNavigation = true;
  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    if (this.firstNavigation) {
      this.firstNavigation = false;
      if (route.component != StoreComponent) {
        this.router.navigateByUrl('/');
        return false;
      }
    }
    return true;
  }
}

//allow -first navigation-hashbang

//disallow- non first navigation -state changes in the browserUrl state if not through a hashbang
