import { AfterViewInit, Component } from '@angular/core';
import { Chart, ChartType, registerables } from 'chart.js';
import * as L from 'leaflet';
import * as _ from 'lodash';
import { AccountService } from '../services/account-service';
import { AccountModel } from '../model/account.model';
import { OperationService } from '../services/operation-service';
import { OperationModel } from '../model/operation.model';
import { Customer } from '../services/customer';
import {CustomerModel} from '../model/customer.model';

const cityCoordinates: { [city: string]: [number, number] } = {
  "Tetouan": [35.5729, -5.3671],
  "Tanger": [35.7595, -5.8339],
  "Al Hoceima": [35.2442, -3.9315],
  "Oujda": [34.6833, -1.9167],
  "Nador": [35.1681, -2.9287],
  "Fes": [34.0331, -5.0003],
  "Meknes": [33.8935, -5.5473],
  "Taza": [34.2167, -4.0167],
  "Khenifra": [32.9394, -5.6689],
  "Beni Mellal": [32.3373, -6.3498],
  "Khouribga": [32.8822, -6.9063],
  "Casablanca": [33.5731, -7.5898],
  "Settat": [32.9924, -7.6226],
  "El Jadida": [33.2333, -8.5],
  "Safi": [32.3008, -9.2372],
  "Essaouira": [31.5085, -9.7595],
  "Agadir": [30.4278, -9.5981],
  "Taroudant": [30.4703, -8.8771],
  "Tiznit": [29.6974, -9.7323],
  "Laayoune": [27.1536, -13.2033],
  "Dakhla": [23.6847, -15.9570],
  "Errachidia": [31.9314, -4.4242],
  "Midelt": [32.6855, -4.7443],
  "Ouarzazate": [30.9335, -6.9370],
  "Zagora": [30.3322, -5.8370],
  "Guelmim": [28.9870, -10.0574],
  "Tan-Tan": [28.4380, -11.1034],
  "Marrakech": [31.6295, -7.9811],
  "Rabat": [34.0209, -6.8416],
};

@Component({
  selector: 'app-insights',
  templateUrl: './insights.html',
  styleUrls: ['./insights.css']
})
export class Insights implements AfterViewInit {
  constructor(private accountService: AccountService, private operationService: OperationService,private customerService : Customer) {}
  savingCount = 0;
  currentCount = 0;
  creditCount = 0;
  debitCount = 0;
  createdCount = 0;
  suspendedCount = 0;
  activatedCount = 0;

  private map: L.Map | undefined;
  ngAfterViewInit(): void {
    Chart.register(...registerables);
    this.balanceByStatus();
    this.creditsVsDebitsOverTime();
    this.topCustomersByBalance();

    this.accountTypeCount(); //to transform it to card
    this.accountsByStatus();// to transform it to card
    this.operationCountByType(); // to transform it to card

    // init map
    this.initMap();
    this.loadCustomerMarkers();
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

  private initMap(): void {
    this.map = L.map('map').setView([33.5731, -7.5898], 6); // Center on Morocco

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);
  }
  private loadCustomerMarkers(): void {
    this.customerService.getCustomers().subscribe((customers: CustomerModel[]) => {
      const grouped = customers.reduce((acc, customer) => {
        acc[customer.city] = acc[customer.city] || [];
        acc[customer.city].push(customer);
        return acc;
      }, {} as { [city: string]: CustomerModel[] });

      Object.entries(grouped).forEach(([city, customerList]) => {
        const coords = cityCoordinates[city];
        if (!coords) return;

        const popupContent = customerList
          .map(c => `<strong>${c.name}</strong><br>${c.email}`)
          .join('<hr>');

        L.marker(coords).addTo(this.map!)
          .bindPopup(`<h4>${city}</h4>${popupContent}`);
      });
    });
  }

}
