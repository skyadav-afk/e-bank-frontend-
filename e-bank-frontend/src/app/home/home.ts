import {AfterViewInit, Component, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {CustomerModel} from '../model/customer.model';
import {Customer} from '../services/customer';
import {AccountModel} from '../model/account.model';
import {AccountService} from '../services/account-service';
import {OperationModel} from '../model/operation.model';
import {OperationService} from '../services/operation-service';
import {Auth} from '../services/auth';
import * as _ from 'lodash';
import {Chart, registerables} from 'chart.js';


@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit , AfterViewInit{

  customers! : Observable<Array<CustomerModel>>
  accounts! : Observable<Array<AccountModel>>
  operations! : Observable<Array<OperationModel>>
  totalCredit: number = 0;
  totalDebit: number = 0;
  netRevenue: number = 0;
  constructor(private customer:Customer ,
              private accountService:AccountService,
              private operationService:OperationService,
              protected authService:Auth) {
  }
  ngOnInit(): void {
    this.customers=this.customer.getCustomers();
    this.accounts=this.accountService.getAllAccounts()
    this.operations=this.operationService.getAllOperations()
    this.operations.subscribe(operations => {
      this.totalCredit=operations
        .filter(operation => operation.type === 'CREDIT')
        .reduce((sum, operation) => sum + operation.amount, 0);

      this.totalDebit = operations
        .filter(operation => operation.type === 'DEBIT')
        .reduce((sum, operation) => sum + operation.amount, 0);

      this.netRevenue = this.totalCredit - this.totalDebit;
    })
}

  ngAfterViewInit(): void {
    Chart.register(...registerables);
    this.numberOfOperationsOverTime();
  }
  numberOfOperationsOverTime() {
    this.operationService.getAllOperations().subscribe((operations: OperationModel[]) => {
      const groupedByDate = _.groupBy(operations, op => new Date(op.operationDate).toISOString().slice(0, 7));
      const labels = Object.keys(groupedByDate).sort();

      const operationsCount = labels.map(date => groupedByDate[date].length);

      new Chart('operationsPerMonth', {
        type: 'line',
        data: {
          labels,
          datasets: [
            {
              label:'Transactions',
              data: operationsCount,
              fill: true,
              backgroundColor: 'rgba(153, 102, 255, 0.2)',
              borderColor: 'rgba(153, 102, 255, 1)',
              tension: 0.4
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false, // Important for fixed height container
          plugins: {
            legend: {
              display: true,
              position: 'top'
            },
            tooltip: {
              mode: 'index',
              intersect: false
            }
          },
          interaction: {
            mode: 'nearest',
            axis: 'x',
            intersect: false
          },
          scales: {
            x: {
              grid: {
                display: false
              },
              title: {
                display: true,
                text: 'Month'
              }
            },
            y: {
              beginAtZero: true,
              title: {
                display: true,
                text: 'Number of Transactions '
              }
            }
          }
        }

      });
    });
  }

}
