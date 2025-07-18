import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {CustomerModel} from '../model/customer.model';
import {environment} from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class Customer {
  constructor(private http:HttpClient) {}
  public getCustomers() : Observable<Array<CustomerModel>> {
    return this.http.get<Array<CustomerModel >>(environment.backendHost+"/customers");
  }
  public searchCustomers(keyword: string): Observable<Array<CustomerModel>> {
    return this.http.get<Array<CustomerModel>>(environment.backendHost+"/customers/search?keyword="+keyword);
  }
}
