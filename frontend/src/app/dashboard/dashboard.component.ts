import { Component, OnInit } from '@angular/core';
import { DashboardService } from "../services/dashboard.service";


@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  totalCustomers: number = 0;
  totalAccounts: number = 0;
  totalTransactions: number = 0;
  transactionVolume: number = 0;



  constructor(private dashboardService: DashboardService) { }

  ngOnInit(): void {
    this.getDashboardStatistics();
  }



  // Récupérer les statistiques du Dashboard
  getDashboardStatistics(): void {
    this.dashboardService.getDashboardStatistics().subscribe({
      next: (data) => {
        this.totalCustomers = data.totalCustomers;
        this.totalAccounts = data.totalAccounts;
        this.totalTransactions = data.totalTransactions;
        this.transactionVolume = data.transactionVolume;
      },
      error: (err) => {
        console.error("Error fetching dashboard statistics: ", err);
      }
    });
  }

}
