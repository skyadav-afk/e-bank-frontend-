import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomerModel } from '../model/customer.model';
import { AccountService } from '../services/account-service';
import { AccountModel } from '../model/account.model';
import { Observable } from 'rxjs';

import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

@Component({
  selector: 'app-customer-accounts',
  standalone: false,
  templateUrl: './customer-accounts.html',
  styleUrl: './customer-accounts.css'
})
export class CustomerAccounts implements OnInit {
  customerId!: string;
  customer!: CustomerModel;
  accounts!: Observable<Array<AccountModel>>;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private accountService: AccountService
  ) {
    this.customer = this.router.getCurrentNavigation()?.extras.state as CustomerModel;
  }

  ngOnInit(): void {
    this.customerId = this.route.snapshot.params['id'];
    this.accounts = this.accountService.getAccountsByCustomer(this.customerId);
  }

  // PDF Export
  downloadAsPDF(accountList: AccountModel[]) {
    const doc = new jsPDF();
    doc.text(`Accounts for ${this.customer.name}`, 14, 10);

    const rows = accountList.map(acc => [
      acc.id,
      acc.accountType,
      acc.status,
      acc.balance.toFixed(2) + ' MAD',
      new Date(acc.createdAt).toLocaleDateString(),
      acc.accountType === 'SavingAccount' ? `${acc.interestRate}%` :
        acc.accountType === 'CurrentAccount' ? `${acc.overdraft} MAD` : 'N/A'
    ]);

    autoTable(doc, {
      head: [['ID', 'Type', 'Status', 'Balance', 'Created', 'Extra']],
      body: rows,
      startY: 20
    });

    doc.save(`${this.customer.name}_Accounts.pdf`);
  }

  // CSV Export
  downloadCSV(accountList: AccountModel[]) {
    const header = ['ID', 'Type', 'Status', 'Balance', 'CreatedAt', 'Extra'];
    const rows = accountList.map(acc => [
      acc.id,
      acc.accountType,
      acc.status,
      acc.balance.toFixed(2),
      new Date(acc.createdAt).toLocaleDateString(),
      acc.accountType === 'SavingAccount' ? acc.interestRate : acc.overdraft
    ]);

    const csvContent = [header, ...rows]
      .map(e => e.join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${this.customer.name}_accounts.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  }

  // JSON Export
  downloadJSON(accountList: AccountModel[]) {
    const json = JSON.stringify(accountList, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${this.customer.name}_accounts.json`;
    a.click();
    window.URL.revokeObjectURL(url);
  }
}
