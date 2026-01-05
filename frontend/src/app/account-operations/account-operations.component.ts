import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AccountsService } from '../services/accounts.service';

@Component({
  selector: 'app-account-operations',
  templateUrl: './account-operations.component.html',
  styleUrls: ['./account-operations.component.css'],
  standalone: false
})
export class AccountOperationsComponent implements OnInit {
  accountId: string | null = null;
  operations: any[] = [];
  filteredOperations: any[] = [];
  loading: boolean = true; // To manage the loading state
  searchTerm: string = ''; // For operation type filter
  startDate: string = '';  // Start date for filtering
  endDate: string = '';    // End date for filtering

  constructor(
    private route: ActivatedRoute,
    private accountsService: AccountsService
  ) {}

  ngOnInit(): void {
    // DEBUG
    console.log('DEBUG - accountId depuis URL:', this.route.snapshot.paramMap.get('accountId'));

    // Get the accountId from the route parameters
    this.accountId = this.route.snapshot.paramMap.get('accountId');

    // Fetch operations for the account
    if (this.accountId) {
      console.log('DEBUG - Appel fetchOperations avec:', this.accountId);
      this.fetchOperations(this.accountId);
    } else {
      console.error('DEBUG - Aucun accountId trouvé dans l\'URL');
    }
  }

  fetchOperations(accountId: string): void {
    this.accountsService.getAccountOperations(accountId).subscribe(
      (data) => {
        // DEBUG
        console.log('DEBUG - Données reçues du backend:', data);
        console.log('DEBUG - Nombre d\'opérations:', data?.length || 0);

        this.operations = data;
        this.filteredOperations = [...this.operations]; // Initially show all operations
        this.loading = false;
      },
      (error) => {
        // DEBUG
        console.error('DEBUG - Erreur API:', error);
        console.error('DEBUG - Status:', error.status);
        console.error('DEBUG - Message:', error.message);
        console.error('Error fetching operations', error);
      }
    );
  }

  // Method to filter operations based on date range and operation type
  filterOperations(): void {
    this.filteredOperations = this.operations.filter((operation) => {
      let isWithinDateRange = true;

      // Filter by date range
      if (this.startDate) {
        isWithinDateRange = new Date(operation.operationDate) >= new Date(this.startDate);
      }
      if (this.endDate) {
        isWithinDateRange = isWithinDateRange && new Date(operation.operationDate) <= new Date(this.endDate);
      }

      // Filter by operation type (if search term is provided)
      const matchesSearchTerm = this.searchTerm
        ? operation.type.toLowerCase().includes(this.searchTerm.toLowerCase())
        : true;

      return isWithinDateRange && matchesSearchTerm;
    });
  }
}
