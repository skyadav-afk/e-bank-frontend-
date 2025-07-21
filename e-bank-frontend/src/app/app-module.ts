import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navbar } from './navbar/navbar';
import { Home } from './home/home';
import { Customers } from './customers/customers';
import { Accounts } from './accounts/accounts';
import { Insights } from './insights/insights';
import { provideHttpClient } from '@angular/common/http';
import {ReactiveFormsModule} from '@angular/forms';
import { NewCustomer } from './new-customer/new-customer';
import { CustomerAccounts } from './customer-accounts/customer-accounts';


@NgModule({
  declarations: [
    App,
    Navbar,
    Home,
    Customers,
    Accounts,
    Insights,
    NewCustomer,
    CustomerAccounts,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient()
  ],
  bootstrap: [App]
})
export class AppModule { }
