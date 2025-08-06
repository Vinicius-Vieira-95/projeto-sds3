import { Component } from '@angular/core';
import { BarChart } from "../../components/bar-chart/bar-chart";
import { DonutChart } from "../../components/donut-chart/donut-chart";
import { DataTable } from "../../components/data-table/data-table";

@Component({
  selector: 'app-dashboard',
  imports: [BarChart, DonutChart, DataTable],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

}
