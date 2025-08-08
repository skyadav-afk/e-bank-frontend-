import {Component, OnInit} from '@angular/core';
import {Auth} from '../services/auth';
import {jwtDecode} from 'jwt-decode';
import {Customer} from '../services/customer';
import {CustomerModel} from '../model/customer.model';
import {AccountModel} from '../model/account.model';
import {AccountService} from '../services/account-service';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit {

  username: any;
  customer?: CustomerModel;
  accounts!: AccountModel[];
  constructor(private authService:Auth, private customerService:Customer ,private accountService:AccountService) {
  }

  ngOnInit(): void {
    let jwtDecoded:any = jwtDecode(this.authService.accessToken);
    this.username = jwtDecoded.sub;
    this.customerService.getCustomerByName(this.username).subscribe({
      next: data => {
        this.customer = data;
        console.log("Customer loaded");

        // ✅ Now safely access the id
        if (this.customer && this.customer.id !== undefined) {
          const customerId = this.customer.id;

          // Use it to load accounts, for example
          this.accountService.getAccountsByCustomer(customerId.toString()).subscribe({
            next: accountData => {
              this.accounts = accountData;
              console.log("Accounts loaded : " + this.accounts);
            },
            error: err => console.error('Failed to load accounts:', err)
          });
        }
      },
      error: (err) => {
        console.error("Failed to load customer:", err);
      }
    });


  }


}
