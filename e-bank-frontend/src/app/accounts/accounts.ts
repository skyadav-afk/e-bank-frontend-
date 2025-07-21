import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {AccountService} from '../services/account-service';
import {catchError, Observable, throwError} from 'rxjs';
import {AccountDetails} from '../model/account.model';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { formatDate } from '@angular/common';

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

  constructor(private formBuilder: FormBuilder, private accountService: AccountService ) {}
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



  downloadStatement(accountDetails: any) {
    const doc = new jsPDF();

    // 🧾 Header
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('Account Statement', 14, 15);

    // 📌 Account Information
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    let infoStartY = 25;
    const lineHeight = 7;

    const infoItems = [
      ['Account Holder:', accountDetails.customerName],
      ['Account ID:', accountDetails.accountId],
      ['Account Type:', accountDetails.accountType],
      ['Status:', accountDetails.status],
      ['Created On:', formatDate(accountDetails.createdAt, 'dd/MM/yyyy', 'en-US')],
      ['Balance:', `${accountDetails.balance.toFixed(2)} MAD`]
    ];

    infoItems.forEach(([label, value]) => {
      doc.setFont('helvetica', 'bold');
      doc.text(label, 14, infoStartY);
      doc.setFont('helvetica', 'normal');
      doc.text(String(value), 60, infoStartY);
      infoStartY += lineHeight;
    });

    // 📊 Transactions Table
    const tableStartY = infoStartY + 5;
    const rows = accountDetails.accountOperationDTOs.map((op: any) => [
      op.id,
      formatDate(op.operationDate, 'dd/MM/yyyy', 'en-US'),
      formatDate(op.operationDate, 'HH:mm:ss', 'en-US'),
      op.type,
      `${op.amount.toFixed(2)} MAD`,
      op.description || '-'
    ]);

    autoTable(doc, {
      startY: tableStartY,
      head: [['#', 'Date', 'Time', 'Type', 'Amount', 'Description']],
      body: rows,
      headStyles: {
        fillColor: [0, 123, 255], // Bootstrap Primary
        textColor: 255,
        fontStyle: 'bold'
      },
      styles: {
        fontSize: 10
      }
    });

    // 💾 Save PDF
    const fileName = `statement_${accountDetails.accountId}.pdf`;
    doc.save(fileName);
  }
}
