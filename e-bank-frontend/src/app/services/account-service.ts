import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../environments/environment';
import {AccountDetails, AccountModel} from '../model/account.model';
import {Observable} from 'rxjs';
import {CustomerModel} from '../model/customer.model';

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  constructor(private http:HttpClient) {}

  public getAccount(accountId : string, page : number, size : number):Observable<AccountDetails>{
    return this.http.get<AccountDetails>(environment.backendHost+"/account/"+accountId+"/pageOperations?page="+page+"&size="+size);
  }

  public getAllAccounts() : Observable<Array<AccountModel>> {
    return this.http.get<Array<AccountModel>>(environment.backendHost+"/accounts");
  }

  public debit (accountId : string, amount : number, description : string){
    return this.http.post(environment.backendHost+"/account/"+accountId+"/debit?amount="+amount+"&description="+description,null);
  }

  public credit (accountId : string, amount : number, description : string){
    return this.http.post(environment.backendHost+"/account/"+accountId+"/credit?amount="+amount+"&description="+description,null);
  }

  public transfer (accountId : string, toAccountId : string, amount : number){
    return this.http.post(environment.backendHost+"/account/"+accountId+"/transfer?toAccountId="+toAccountId+"&amount="+amount,null);
  }

  public getAccountsByCustomer(customerId : string ):Observable<Array<AccountModel>>{
    return this.http.get<Array<AccountModel>>(environment.backendHost+"/accounts/"+customerId);
  }
}
