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

const routes: Routes = [

  { path: 'login', component: Login},
  {path : '', redirectTo:'/login', pathMatch:'full' },
  { path: 'admin', component: AdminTemplate, children :[
      { path: 'home', component: Home},
      { path: 'accounts', component: Accounts },
      { path: 'customers', component: Customers },
      { path: 'new-customer', component: NewCustomer },
      { path: 'customer-accounts/:id', component: CustomerAccounts },
      { path: 'update-customer/:id', component: NewCustomer },
      { path: 'insights', component: Insights },
    ]},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
