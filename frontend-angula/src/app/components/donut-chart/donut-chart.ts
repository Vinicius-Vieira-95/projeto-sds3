import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';
import { ApexChart, ApexNonAxisChartSeries, ApexLegend, ChartComponent } from 'ng-apexcharts';
import { SaleService } from '../../core/services/sale.service';

export type ChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  labels: string[];
  legend: ApexLegend;
  colors: string[]
};

export const pastelColors: string[] = [
  "#FFD1DC", // Pastel Pink
  "#A2CFFE", // Baby Blue
  "#B5EAD7", // Mint Green
  "#E3E4FA", // Lavender
  "#FFDAB9", // Peach
  "#FFFFE0", // Light Yellow
  "#B0E0E6", // Powder Blue
  "#87CEFA", // Sky Blue
  "#98FB98", // Pale Green
  "#F08080", // Light Coral
  "#D8BFD8", // Thistle
  "#FFE4E1"  // Misty Rose
];


@Component({
  selector: 'app-donut-chart',
  imports: [CommonModule, NgApexchartsModule, ChartComponent],
  templateUrl: './donut-chart.html',
  styleUrl: './donut-chart.css'
})
export class DonutChart implements OnInit {

  series: ApexNonAxisChartSeries = [];
  labels: string[] = [];

  @ViewChild("chart") chart!: ChartComponent;
  public chartOptions!: ChartOptions;

  constructor(private saleService: SaleService){}

  ngOnInit (): void {
    this.loadDonutChart();
  }

  loadDonutChart() {
    this.saleService.getAmountBySeller()
      .subscribe(data => {
          const myLabels = data.map(x => x.sellerName)
          const mySeries = data.map(x => x.sum)

          this.labels = myLabels
          this.series = mySeries

          this.chartOptions = {
            series: mySeries,
            chart: {
              type: 'donut',
              height: 240
            },
            labels: myLabels,
            legend: {
              show: true
            },
            colors: pastelColors
          };
      })
  }
}
