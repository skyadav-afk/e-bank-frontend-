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

  public saveCustomer(customer: CustomerModel): Observable<CustomerModel> {
    return this.http.post<CustomerModel>(environment.backendHost+"/customer",customer);
  }
  public deleteCustomer(id: number | undefined) {
    return this.http.delete(environment.backendHost+"/customer/"+ id);
  }

  public updateCustomer(customer: CustomerModel, id: number): Observable<CustomerModel> {
    return this.http.put<CustomerModel>(environment.backendHost+"/customer/"+ id,customer);
  }

  getCustomerById(id: number) {
    return this.http.get<CustomerModel>(environment.backendHost + "/customer/profile/" + id);
  }

  getCustomerByName(name: string) : Observable<CustomerModel> {
    return this.http.get<CustomerModel>(environment.backendHost+"/customer/search?name="+name);
  }
}
