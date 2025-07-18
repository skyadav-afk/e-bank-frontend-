import {Component, OnInit} from '@angular/core';
import {Customer} from '../services/customer';
import {catchError, Observable, throwError} from 'rxjs';
import {CustomerModel} from '../model/customer.model';
import {FormBuilder, FormGroup} from '@angular/forms';

@Component({
  selector: 'app-customers',
  standalone: false,
  templateUrl: './customers.html',
  styleUrl: './customers.css'
})
export class Customers implements OnInit {
  // errorMessage : String | undefined; more precise
  // errorMessage : String | null = null;
  // constructor(private http:HttpClient) {}
  //customers : any
  customers! : Observable<Array<CustomerModel>>
  errorMessage! : string;
  searchFormGroup!: FormGroup;
  constructor(private customer:Customer , private formBuilder: FormBuilder) {}
  ngOnInit(): void {
    this.searchFormGroup = this.formBuilder.group({
      keyword : this.formBuilder.control("")
    })
    this.handleSearchCustomers()
  }
  handleSearchCustomers() {
    let kw = this.searchFormGroup?.value.keyword;
    this.customers= this.customer.searchCustomers(kw).pipe(
      catchError(error =>{
        this.errorMessage = error.message;
        return throwError(error);
      })
    )
  }
    //  methode 1
    // this.http.get("http://localhost:8085/customers").subscribe({
    //   next: data => {
    //     this.customers = data;
    //   },
    //   error: err => {
    //     console.error('Error fetching customers:', err);
    //   },
    //   complete: () => {
    //     console.log('Customer fetch complete');
    //   }
    // });
    //  methode 2
    // this.customer.getCustomers().subscribe({
    //  next: data => {
    //     this.customers = data;
    //  },
    //  error: err => {
    //    this.errorMessage = err.message;
    //    console.error('Error fetching customers:', err);
    //  },
    //   complete: () => {
    //    console.log('Customer fetch complete');
    //   }
    //  });


}
