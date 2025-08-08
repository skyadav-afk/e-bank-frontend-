import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {jwtDecode} from 'jwt-decode';
import {Router} from '@angular/router';
import {CustomerModel} from '../model/customer.model';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  constructor(private http: HttpClient, private router: Router) { }

  isAuthenticated: boolean = false;
  roles: any;
  username: any;
  accessToken: any;
  public login(username: string, password: string) {
    let options = {
      headers: new HttpHeaders().set('Content-Type', 'application/x-www-form-urlencoded')
    }
    let params = new HttpParams().set('username', username).set('password', password);
    return this.http.post("http://localhost:8085/auth/login", params, options)
  }

  loadProfile(data: any) {
    this.isAuthenticated = true;
    this.accessToken = data['access-token'];
    console.log("Token loaded:", this.accessToken);
    let jwtDecoded:any = jwtDecode(this.accessToken);
    this.username = jwtDecoded.sub;
    this.roles = jwtDecoded.scope;
    window.localStorage.setItem('access-token', this.accessToken);

  }

  logout() {
    this.isAuthenticated = false;
    this.accessToken = undefined;
    this.username = undefined;
    this.roles=undefined
    window.localStorage.removeItem('access-token');
    this.router.navigateByUrl('/login');
  }

  loadJWTTokenFromLocalStorage() {
    let token = window.localStorage.getItem('access-token');
    if (token) {
      this.loadProfile({'access-token': token});
      this.router.navigateByUrl('/admin/home');
    }
  }

  public signup(customer: CustomerModel): Observable<CustomerModel> {
    return this.http.post<CustomerModel>("http://localhost:8085/auth/signup",customer);
  }
}
