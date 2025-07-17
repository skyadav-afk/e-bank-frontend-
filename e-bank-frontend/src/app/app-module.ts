import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navbar } from './navbar/navbar';
import { Home } from './home/home';
import { Customers } from './customers/customers';
import { Accounts } from './accounts/accounts';
import { Insights } from './insights/insights';

@NgModule({
  declarations: [
    App,
    Navbar,
    Home,
    Customers,
    Accounts,
    Insights
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
