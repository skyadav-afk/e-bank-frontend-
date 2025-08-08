import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navbar } from './navbar/navbar';
import { Home } from './home/home';
import { Customers } from './customers/customers';
import { Accounts } from './accounts/accounts'
import {HTTP_INTERCEPTORS,HttpClientModule} from '@angular/common/http';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { NewCustomer } from './new-customer/new-customer';
import { CustomerAccounts } from './customer-accounts/customer-accounts';
import {AppHttpInterceptor} from './interceptors/app-http-interceptor';
import {RouterModule} from '@angular/router';
import {Login} from './login/login';
import {AdminTemplate} from './admin-template/admin-template';
import { NotAuthorized } from './not-authorized/not-authorized';
import { Profile } from './profile/profile';



@NgModule({
  declarations: [
    App,
    Navbar,
    Home,
    Customers,
    Accounts,
    NewCustomer,
    CustomerAccounts,
    Login,
    AdminTemplate,
    NotAuthorized,
    Profile
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    RouterModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AppHttpInterceptor,
      multi: true
    }
  ],
  bootstrap: [App]
})
export class AppModule { }
