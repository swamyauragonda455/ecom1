import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
//subject is refered as a pushable observable and it does multicasting

@Injectable()
export class ConnectionService {
  private connEvent: Subject<boolean>;
  constructor() {
    this.connEvent = new Subject<boolean>();
    window.addEventListener('online', (e) => this.handleConnectionChange(e));
    window.addEventListener('offline', (e) => this.handleConnectionChange(e));
  }
  private handleConnectionChange(event: any) {
    console.log(event);
    this.connEvent.next(this.connected);
  }
  get connected(): boolean {
    return window.navigator.onLine;
  }
  get Changes(): Observable<boolean> {
    return this.connEvent;
  }
}
