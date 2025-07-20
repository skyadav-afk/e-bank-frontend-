import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {AccountService} from '../services/account-service';
import {catchError, Observable, throwError} from 'rxjs';
import {AccountDetails} from '../model/account.model';

@Component({
  selector: 'app-accounts',
  standalone: false,
  templateUrl: './accounts.html',
  styleUrl: './accounts.css'
})
export class Accounts  implements OnInit {

  accountFormGroup!: FormGroup;
  currentPage =0;
  pageSize = 5;
  accountObservable! : Observable<AccountDetails>
  operationsFormGroup!: FormGroup;
  errorMessage! : string;

  constructor(private formBuilder: FormBuilder, private accountService: AccountService) {}
  ngOnInit(): void {
    this.accountFormGroup=this.formBuilder.group({
      accountId: this.formBuilder.control('', [Validators.required]),
    })
    this.operationsFormGroup=this.formBuilder.group({
      operationType: this.formBuilder.control('', [Validators.required]),
      amount: this.formBuilder.control(0, [Validators.required]),
      description: this.formBuilder.control('', [Validators.required]),
      accountDestinationId: this.formBuilder.control(null),
    })
  }
  handleSearchAccount() {
    let accountId : string = this.accountFormGroup.value.accountId;
    this.accountObservable = this.accountService.getAccount(accountId, this.currentPage, this.pageSize).pipe(
      catchError(err => {
        this.errorMessage = err.message;
        return throwError(err);
      })
    );
  }

  gotoPage(page: number) {
    this.currentPage=page;
    this.handleSearchAccount()

  }

  handleAccountOperation() {
    let accountId : string = this.accountFormGroup.value.accountId;
    let operationType :string =this.operationsFormGroup.value.operationType;
    let amount: number = this.operationsFormGroup.value.amount;
    let description: string = this.operationsFormGroup.value.description;
    let toAccountId : string=this.operationsFormGroup.value.accountDestinationId;
    if (operationType === 'DEBIT') {
      this.accountService.debit(accountId,amount,description).subscribe(
        {
          next: (data) => {
            alert("successful Debit")
            this.operationsFormGroup.reset()
          },
          error : (error) => {
            console.log(error);
          }
        }
      )
    }
    else if (operationType === 'CREDIT') {
      this.accountService.credit(accountId,amount,description).subscribe(
        {
          next: (data) => {
            alert("successful Credit")
            this.operationsFormGroup.reset()
          },
          error : (error) => {
            console.log(error);
          }
        }
      )
    }
    else if (operationType === 'TRANSFER') {
      this.accountService.transfer(accountId,toAccountId,amount).subscribe(
        {
          next: (data) => {
            alert("successful transfer")
            this.operationsFormGroup.reset()
          },
          error : (error) => {
            console.log(error);
          }
        }
      )
    }
  }
}
