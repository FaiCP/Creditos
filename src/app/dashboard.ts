import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FinancialService } from './financial.service'; // Importación corregida
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData } from 'chart.js';
import { Account } from './models';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dashboard {
  private financialService = inject(FinancialService);

  // --- Señales del Servicio Financiero ---
  accounts = this.financialService.accounts;
  loans = this.financialService.loans;

  // --- Métricas Clave (usando `computed`) ---
  public totalBalance = computed(() => this.accounts().reduce((sum, acc) => sum + acc.balance, 0));
  public totalLoanAmount = computed(() => this.loans().reduce((sum, loan) => sum + loan.amount, 0));
  public totalAccounts = computed(() => this.accounts().length);
  public totalLoans = computed(() => this.loans().length);

  // --- Gráfico de Anillo (Doughnut Chart) para Balance vs. Deuda ---
  public doughnutChartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    cutout: '70%',
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
        labels: { color: '#f0f0f0', font: { size: 14 } }
      }
    }
  };
  public doughnutChartData = computed<ChartData<'doughnut'>>(() => ({
    labels: ['Saldo Total', 'Deuda Total'],
    datasets: [{
      data: [this.totalBalance(), this.totalLoanAmount()],
      backgroundColor: ['#4caf50', '#e57373'],
      hoverBackgroundColor: ['#66bb6a', '#ef9a9a'],
      borderColor: '#2c2c2c',
      borderWidth: 4
    }]
  }));

  // --- Gráfico de Barras (Bar Chart) para Saldos por Cuenta ---
  public barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    indexAxis: 'y',
    scales: {
      x: {
        ticks: { color: '#a0a0a0' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' }
      },
      y: {
        ticks: { color: '#f0f0f0', font: { size: 12 } },
        grid: { display: false }
      }
    },
    plugins: {
      legend: { display: false }
    }
  };
  public barChartData = computed<ChartData<'bar'>>(() => ({
    labels: this.accounts().map((a: Account) => a.accountHolder),
    datasets: [{
      data: this.accounts().map((a: Account) => a.balance),
      label: 'Saldo',
      backgroundColor: 'rgba(195, 161, 104, 0.8)',
      hoverBackgroundColor: '#c3a168',
      borderColor: '#c3a168',
      borderWidth: 2,
      borderRadius: 4
    }]
  }));
}
