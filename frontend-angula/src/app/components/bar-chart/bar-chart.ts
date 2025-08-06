import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ApexChart, ApexXAxis, ApexPlotOptions, ApexAxisChartSeries, NgApexchartsModule } from 'ng-apexcharts';
import { SaleService } from '../../core/services/sale.service';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  plotOptions: ApexPlotOptions;
  colors: string[]
};

@Component({
  selector: 'app-bar-chart',
  imports: [ CommonModule, NgApexchartsModule ],
  templateUrl: './bar-chart.html',
  styleUrl: './bar-chart.css'
})
export class BarChart implements OnInit{

  public chartOptions!: ChartOptions;


  constructor(private saleService: SaleService) {}

  ngOnInit(): void {
    this.loadBarChart();
  }

  loadBarChart(){
    this.saleService.getSuccessBySeller()
    .subscribe(data => {
        const myLabels = data.map(x => x.sellerName);
        const mySeries = data.map(x => this.round(100 * x.deals / x.visited, 1));

        this.chartOptions = {
          series: [{
            name: "Sucesso %",
            data: mySeries
          }],
          chart: {
            type: 'bar',
            height: 240
          },
          xaxis: {
            categories: myLabels
          },
          plotOptions: {
            bar: {
              colors:{
                backgroundBarColors: ["#dedede"],
                backgroundBarRadius: 4
              },
              borderRadius: 4,
              horizontal: false
            }
          },
          colors: ["#75ea99"]
        };

      }
    );
  }

  round(value: number, precision: number) {
    const multiplier = Math.pow(10, precision || 0);
    return Math.round(value * multiplier) / multiplier;
  }

}
