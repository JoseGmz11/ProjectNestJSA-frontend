import { Component, OnInit, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { VentaService } from '../../services/venta.service';
import { AbonoService } from '../../services/abono.service';
import { Venta, CreateAbonoDto } from '../../models/venta';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-lista-venta',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './lista-venta.html',
  styleUrl: './lista-venta.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListaVenta implements OnInit{
  ventas: Venta[] = [];
  ventasFiltradas: Venta[] = [];
  filtroEstatus: 'TODAS' | 'PENDIENTE' | 'PAGADO' = 'TODAS';
  ventaSeleccionada: Venta | null = null;

  montoAbono: number | null = null;
  metodoPago: 'EFECTIVO' | 'TRANSFERENCIA' = 'EFECTIVO';
  referenciaAbono: string = '';
  registrandoAbono = false;

  constructor(
    private ventaService: VentaService,
    private abonoService: AbonoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarVentas();
  }

  cargarVentas(mantenerIdSeleccionado?: number): void {
    this.ventaService.lista().subscribe({
      next: (data) => {
        this.ventas = data;
        this.aplicarFiltro();
        if (mantenerIdSeleccionado) {
          this.ventaSeleccionada = this.ventas.find(v => v.id === mantenerIdSeleccionado) || null;
        }
        this.cdr.markForCheck();
      },
      error: () => Swal.fire('Error', 'No se pudo cargar el historial de ventas', 'error')
    });
  }

  aplicarFiltro(): void {
    if (this.filtroEstatus === 'TODAS') {
      this.ventasFiltradas = this.ventas;
    } else {
      this.ventasFiltradas = this.ventas.filter(v => v.estatus === this.filtroEstatus);
    }
    this.cdr.markForCheck();
  }

  verDetalle(venta: Venta): void {
    if (this.ventaSeleccionada?.id === venta.id) {
      this.ventaSeleccionada = null;
    } else {
      this.ventaSeleccionada = venta;
      this.montoAbono = Number(venta.saldoPendiente) > 0 ? Number(venta.saldoPendiente) : null;
      this.metodoPago = 'EFECTIVO';
      this.referenciaAbono = '';
    }
    this.cdr.markForCheck();
  }

  registrarAbono(): void {
    if (!this.ventaSeleccionada || !this.montoAbono || this.registrandoAbono) return;

    const saldoActual = Number(this.ventaSeleccionada.saldoPendiente);
    if (this.montoAbono <= 0 || this.montoAbono > saldoActual) {
      Swal.fire('Monto inválido', `Ingresa un monto entre $0.01 y $${saldoActual.toFixed(2)}`, 'warning');
      return;
    }

    this.registrandoAbono = true;
    const dto: CreateAbonoDto = {
      ventaId: this.ventaSeleccionada.id,
      monto: Number(this.montoAbono),
      metodoPago: this.metodoPago,
      ...(this.referenciaAbono.trim() ? { referencia: this.referenciaAbono.trim() } : {})
    };

    this.abonoService.registrarAbono(dto).subscribe({
      next: (res) => {
        this.registrandoAbono = false;
        const ventaId = this.ventaSeleccionada!.id;
        this.montoAbono = null;
        this.referenciaAbono = '';
        this.cargarVentas(ventaId);

        Swal.fire({
          title: res.venta.estatus === 'PAGADO' ? '¡Cuenta Liquidada!' : '¡Abono Registrado!',
          text: `Saldo restante: $${Number(res.venta.saldoPendiente).toFixed(2)}`,
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
      },
      error: (err) => {
        this.registrandoAbono = false;
        this.cdr.markForCheck();
        const msg = Array.isArray(err.error?.message) ? err.error.message[0] : err.error?.message;
        Swal.fire('Error', msg || 'No se pudo registrar el abono', 'error');
      }
    });
  }
}
