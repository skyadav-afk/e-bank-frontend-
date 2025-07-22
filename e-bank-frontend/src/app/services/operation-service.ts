import { Injectable } from '@angular/core';
import {Observable} from 'rxjs';
import {environment} from '../environments/environment';
import {OperationModel} from '../model/operation.model';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class OperationService {

  constructor(private http:HttpClient) {}

  public getAllOperations() : Observable<Array<OperationModel>> {
    return this.http.get<Array<OperationModel>>(environment.backendHost+"/operations");
  }

}
