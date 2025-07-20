import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Customer } from '../services/customer';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomerModel } from '../model/customer.model';

@Component({
  selector: 'app-new-customer',
  standalone: false,
  templateUrl: './new-customer.html',
  styleUrl: './new-customer.css'
})
export class NewCustomer implements OnInit {
  newCustomerForm!: FormGroup;
  customerId!: number | null;

  constructor(
    private formbuilder: FormBuilder,
    private customer: Customer,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.newCustomerForm = this.formbuilder.group({
      name: this.formbuilder.control(null, [Validators.required, Validators.minLength(4)]),
      email: this.formbuilder.control(null, [Validators.required, Validators.email]),
    });

    // Check if it's edit mode
    this.customerId = this.route.snapshot.paramMap.get('id')
      ? +this.route.snapshot.paramMap.get('id')!
      : null;

    if (this.customerId) {
      // Fetch existing customer data and pre-fill the form
      this.customer.getCustomerById(this.customerId).subscribe({
        next: (data: CustomerModel) => {
          this.newCustomerForm.patchValue({
            name: data.name,
            email: data.email
            // add other fields here if any
          });
        },
        error: err => console.log(err),
      });
    }
  }

  handleSaveCustomer() {
    let customerData: CustomerModel = this.newCustomerForm.value;

    if (this.customerId) {
      // Update existing customer
      this.customer.updateCustomer(customerData, this.customerId).subscribe({
        next: data => {
          alert("Customer Updated Successfully!");
          this.router.navigateByUrl("/customers");
        },
        error: error => console.log(error),
      });
    } else {
      // Create new customer
      this.customer.saveCustomer(customerData).subscribe({
        next: data => {
          alert("Customer Saved Successfully!");
          this.newCustomerForm.reset();
          this.router.navigateByUrl("/customers");
        },
        error: error => console.log(error),
      });
    }
  }
}
