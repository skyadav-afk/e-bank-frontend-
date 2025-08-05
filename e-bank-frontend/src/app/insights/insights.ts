import { AfterViewInit, Component } from '@angular/core';
import { Chart, ChartType, registerables } from 'chart.js';
import * as _ from 'lodash';
import { AccountService } from '../services/account-service';
import { AccountModel } from '../model/account.model';
import { OperationService } from '../services/operation-service';
import { OperationModel } from '../model/operation.model';

@Component({
  selector: 'app-insights',
  templateUrl: './insights.html',
  styleUrls: ['./insights.css']
})
export class Insights implements AfterViewInit {
  constructor(private accountService: AccountService, private operationService: OperationService) {}
  savingCount = 0;
  currentCount = 0;
  creditCount = 0;
  debitCount = 0;
  createdCount = 0;
  suspendedCount = 0;
  activatedCount = 0;
  ngAfterViewInit(): void {
    Chart.register(...registerables);
    this.balanceByStatus();
    this.creditsVsDebitsOverTime();
    this.topCustomersByBalance();

    this.accountTypeCount(); //to transform it to card
    this.accountsByStatus();// to transform it to card
    this.operationCountByType(); // to transform it to card
  }



  balanceByStatus() {
    this.accountService.getAllAccounts().subscribe((accounts: AccountModel[]) => {
      const grouped = _.groupBy(accounts, acc => acc.status);
      const labels = Object.keys(grouped);
      const data = labels.map(status => _.sumBy(grouped[status], 'balance'));

      new Chart('balanceByStatus', {
        type: 'doughnut',
        data: {
          labels,
          datasets: [{
            label: 'Balance per Account Status',
            data,
            backgroundColor: [
              'rgba(255, 206, 86, 0.6)',
              'rgba(54, 162, 235, 0.6)',
              'rgba(25, 20, 86, 0.6)'
            ],
            borderColor: [
              'rgba(255, 206, 86, 0.6)',
              'rgba(54, 162, 235, 0.6)',
              'rgba(25, 20, 86, 0.6)'
            ],
            borderWidth: 1,
            borderRadius: 4
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              display: true, // ✅ Show legend
              position: 'bottom', // ✅ Position it below the chart
              labels: {
                font: {
                  size: 12
                }
              }
            },
            tooltip: {
              callbacks: {
                label: function(context) {
                  const value = context.parsed;
                  return `${context.label}: ${value.toLocaleString()} DH`;
                }
              }
            }
          }
        }
      });
    });
  }
  creditsVsDebitsOverTime() {
    this.operationService.getAllOperations().subscribe((operations: OperationModel[]) => {
      const groupedByDate = _.groupBy(operations, op => new Date(op.operationDate).toISOString().slice(0, 7));
      const labels = Object.keys(groupedByDate).sort();

      const creditData = labels.map(date =>
        _.sumBy(groupedByDate[date].filter(op => op.type === 'CREDIT'), 'amount')
      );
      const debitData = labels.map(date =>
        _.sumBy(groupedByDate[date].filter(op => op.type === 'DEBIT'), 'amount')
      );

      new Chart('creditDebitPerMonth', {
        type: 'line',
        data: {
          labels,
          datasets: [
            {
              label: 'Credit',
              data: creditData,
              fill: true,
              backgroundColor: 'rgba(75, 192, 192, 0.2)',
              borderColor: 'rgba(75, 192, 192, 1)',
              tension: 0.4,
              stack: 'stack1'
            },
            {
              label: 'Debit',
              data: debitData,
              fill: true,
              backgroundColor: 'rgba(255, 159, 64, 0.2)',
              borderColor: 'rgba(255, 159, 64, 1)',
              tension: 0.4,
              stack: 'stack1'
            }
          ]
        },
        options: {
          responsive: true,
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
              stacked: true,
              title: {
                display: true,
                text: 'Month'
              }
            },
            y: {
              stacked: true,
              beginAtZero: true,
              title: {
                display: true,
                text: 'Amount'
              }
            }
          }
        }
      });
    });
  }
  topCustomersByBalance() {
    this.accountService.getAllAccounts().subscribe((accounts: AccountModel[]) => {
      const grouped = _.groupBy(accounts, acc => acc.customerDTO.name);
      const customerBalances = Object.entries(grouped).map(([customer, accs]) => ({
        customer,
        totalBalance: _.sumBy(accs, 'balance')
      }));
      const topCustomers = customerBalances.sort((a, b) => b.totalBalance - a.totalBalance).slice(0, 10);
      const labels = topCustomers.map(customer => customer.customer);
      const data = topCustomers.map(customer => customer.totalBalance);
      new Chart('topCustomersByBalance', {
        type: 'bar',
        data: {
          labels,
          datasets: [{
            label: 'Top 5 Customers',
            data,
            backgroundColor: 'rgba(255, 99, 132, 0.6)',
            borderColor: 'rgba(255, 99, 132, 1)',
            borderWidth: 1,
            borderRadius: 4
          }]
        },
        options: {
          responsive: true,
          indexAxis: 'y',
          plugins: {
            legend: { display: false }
          },
          scales: {
            x: { title: { display: true, text: 'Balance' }, beginAtZero: true },
            y: { title: { display: true, text: 'Customer' } }
          }
        }
      });
    });
  }
  operationCountByType() {
    this.operationService.getAllOperations().subscribe((operations: OperationModel[]) => {
      const grouped = _.groupBy(operations, op => op.type);
      this.creditCount = grouped['CREDIT'].length;
      this.debitCount = grouped['DEBIT'].length;
    });
  } // number of operation per type  --> 2 card (CREDIT vs DEBIT)
  accountTypeCount() {
    this.accountService.getAllAccounts().subscribe((accounts: AccountModel[]) => {
      const grouped = _.groupBy(accounts, acc => acc.accountType);
      this.currentCount = grouped['CurrentAccount'].length
      this.savingCount = grouped['SavingAccount'].length
    });
  } // number of account per type --> 2 card (SAVING vs CURRENT)
  accountsByStatus() {
    this.accountService.getAllAccounts().subscribe((accounts: AccountModel[]) => {
      const grouped = _.groupBy(accounts, acc => acc.status);
      this.createdCount = grouped['CREATED'].length;
      this.suspendedCount = grouped['SUSPENDED'].length;
      this.activatedCount = grouped['ACTIVATED'].length;

    });
  } // number of account per status --> 3 card (CREATED vs SUSPENDED vs ACTIVATED)
}
