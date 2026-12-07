import { Component, OnInit, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData } from 'chart.js';
import { DashboardService } from '../../services/dashboard.service';
import { DashboardResumen } from '../../models/dashboard';
import { Auth } from '../../services/auth';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, BaseChartDirective],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dashboard implements OnInit {
  resumen: DashboardResumen | null = null;
  cargando = true;

  // Gráfica 1: Ventas diarias del mes (Barras)
  barChartData: ChartData<'bar'> = {
    labels: [],
    datasets: [
      {
        data: [],
        label: 'Ingresos por día ($)',
        backgroundColor: '#0d6efd',
        borderRadius: 6,
      },
    ],
  };

  barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
  };

  // Gráfica 2: Top 5 productos más vendidos (Dona)
  doughnutChartData: ChartData<'doughnut'> = {
    labels: [],
    datasets: [
      {
        data: [],
        backgroundColor: ['#198754', '#0d6efd', '#ffc107', '#0dcaf0', '#6f42c1'],
      },
    ],
  };

  doughnutChartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' },
    },
  };

  constructor(
    public authService: Auth,
    private dashboardService: DashboardService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarEstadisticas();
  }

  cargarEstadisticas(): void {
    this.dashboardService.getResumen().subscribe({
      next: (data) => {
        this.resumen = data;
        this.cargando = false;

        // Poblar gráfica de ventas diarias
        this.barChartData = {
          labels: data.ventasPorDia.map((v) => v.dia),
          datasets: [
            {
              data: data.ventasPorDia.map((v) => v.total),
              label: 'Ventas ($)',
              backgroundColor: '#0d6efd',
              borderRadius: 6,
            },
          ],
        };

        // Poblar gráfica de Top Productos
        this.doughnutChartData = {
          labels: data.topProductos.map((p) => p.nombre),
          datasets: [
            {
              data: data.topProductos.map((p) => p.unidadesVendidas),
              backgroundColor: ['#198754', '#0d6efd', '#ffc107', '#0dcaf0', '#6f42c1'],
            },
          ],
        };

        this.cdr.markForCheck();
      },
      error: () => {
        this.cargando = false;
        this.cdr.markForCheck();
        Swal.fire('Error', 'No se pudieron cargar las métricas del dashboard', 'error');
      },
    });
  }
}
