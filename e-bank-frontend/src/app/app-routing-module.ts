import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {Home} from './home/home';
import {Accounts} from './accounts/accounts';
import {Customers} from './customers/customers';
import {Insights} from './insights/insights';
import {NewCustomer} from './new-customer/new-customer';
import {CustomerAccounts} from './customer-accounts/customer-accounts';
import {Login} from './login/login';
import {AdminTemplate} from './admin-template/admin-template';
import {authenticationGuard} from './guards/authentication-guard';
import {authorizationGuard} from './guards/authorization-guard';
import {NotAuthorized} from './not-authorized/not-authorized';
import {Profile} from './profile/profile';

const routes: Routes = [

  { path: 'login', component: Login},
  {path : '', redirectTo:'/login', pathMatch:'full' },
  { path: 'admin', component: AdminTemplate, canActivate: [authenticationGuard],children :[
      { path: 'home', component: Home},
      { path: 'accounts', component: Accounts },
      { path: 'customers', component: Customers ,canActivate: [authorizationGuard], data: { role: "ADMIN" }},
      { path: 'new-customer', component: NewCustomer,canActivate: [authorizationGuard], data: { role: "ADMIN" } },
      { path: 'customer-accounts/:id', component: CustomerAccounts },
      { path: 'update-customer/:id', component: NewCustomer,canActivate: [authorizationGuard] , data: { role: "ADMIN" }},
      { path: 'insights', component: Insights,canActivate: [authorizationGuard] , data: { role: "ADMIN" }},
      { path: 'notAuthorized', component: NotAuthorized },
      { path: 'profile', component: Profile},
    ]},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
