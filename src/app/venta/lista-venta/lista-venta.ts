import { Component, OnInit, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { VentaService } from '../../services/venta.service';
import { Venta } from '../../models/venta';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-lista-venta',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './lista-venta.html',
  styleUrl: './lista-venta.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListaVenta implements OnInit{
  ventas: Venta[] = [];
  ventaSeleccionada: Venta | null = null;

  constructor(
    private ventaService: VentaService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarVentas();
  }

  cargarVentas(): void {
    this.ventaService.lista().subscribe({
      next: (data) => {
        this.ventas = data;
        this.cdr.markForCheck();
      },
      error: () => {
        Swal.fire('Error', 'No se pudo cargar el historial de ventas', 'error');
      }
    });
  }

  verDetalle(venta: Venta): void {
    this.ventaSeleccionada = this.ventaSeleccionada?.id === venta.id ? null : venta;
    this.cdr.markForCheck();
  }
}
