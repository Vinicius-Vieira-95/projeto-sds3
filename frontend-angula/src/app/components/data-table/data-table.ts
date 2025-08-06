import { Component } from '@angular/core';
import { DatePipe, CurrencyPipe, NgFor, NgIf, DecimalPipe } from '@angular/common';
import { SaleService } from '../../core/services/sale.service';
import { Pagination } from '../pagination/pagination';



@Component({
  selector: 'app-data-table',
  imports: [NgFor, NgIf, DatePipe, CurrencyPipe, DecimalPipe, Pagination],
  templateUrl: './data-table.html',
  styleUrl: './data-table.css'
})
export class DataTable {

  page: any;
  pageSize = 5;
  currentPage = 0;
  totalPages = 0;
  activePage = 0;



  constructor(private saleService: SaleService) {}

  ngOnInit (): void {
    this.loadPage();
  }

  loadPage() {
    this.saleService.getFindAll(this.currentPage, this.pageSize)
      .subscribe( data => {
        this.page = data;
        this.totalPages = data.totalPages;
        this.activePage = data.number;
      });
  }

  changePage(index: number): void {
    this.currentPage = index;
    this.activePage = index;
    this.loadPage();
  }


}
