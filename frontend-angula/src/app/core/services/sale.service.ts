import { Injectable } from '@angular/core';
import { environments } from "../../../environments/sale/environments";
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

const API = environments;

export interface SalePage {
  content: Sale[];
  first: boolean;
  last: boolean;
  number: number;
  totalElements: number;
  totalPages: number;
}

export interface Sale {
  id: number;
  date: string;
  visited: number;
  deals: number;
  amount: number;
  seller: {
    name: string;
  };
}

export interface SaleSumDTO {
  sellerName: string;
  sum: number;
}

export interface SaleSuccessDTO {
  sellerName: string;
  visited: number;
  deals: number;
}

@Injectable({
  providedIn: 'root'
})
export class SaleService {

  constructor(private http: HttpClient ) { }

  getFindAll( page: number, size: number ): Observable<SalePage> {
    const params = new HttpParams()
      .set("page", page.toString())
      .set("size", size.toString())
      .set("sort", "date,desc");
    return this.http.get<SalePage>(API.findAll, { params })
  }

  getAmountBySeller(): Observable<SaleSumDTO[]> {
    return this.http.get<SaleSumDTO[]>(API.amountGroupBySeller);
  }

  getSuccessBySeller(): Observable<SaleSuccessDTO[]> {
    return this.http.get<SaleSuccessDTO[]>(`${API.successGroupBySeller}`);
  }

}
