import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SalePage } from '../../core/services/sale.service';

@Component({
  selector: 'app-pagination',
  imports: [],
  templateUrl: './pagination.html',
  styleUrl: './pagination.css'
})
export class Pagination {

  @Input() page!: SalePage;
  @Output() pageChange = new EventEmitter<number>();

  goToPage(pageNuber: number): void {
    this.pageChange.emit(pageNuber)
  }

}
