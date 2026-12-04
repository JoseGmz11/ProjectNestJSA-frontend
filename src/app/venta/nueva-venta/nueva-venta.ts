import { Component, OnInit, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Producto } from '../../models/producto';
import { ProductoService } from '../../services/producto.service';
import { VentaService } from '../../services/venta.service';
import { CreateVentaDto, ItemCarrito } from '../../models/venta';
import Swal from 'sweetalert2';
import { Cliente } from '../../models/cliente';
import { ClienteService } from '../../services/cliente.service';

@Component({
  selector: 'app-nueva-venta',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './nueva-venta.html',
  styleUrl: './nueva-venta.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NuevaVenta implements OnInit {
  productos: Producto[] = [];
  productosFiltrados: Producto[] = [];
  carrito: ItemCarrito[] = [];
  clientes: Cliente[] = [];
  tipoPago: 'CONTADO' | 'CREDITO' = 'CONTADO';
  clienteId: number | null = null;
  terminoBusqueda: string = '';
  procesando: boolean = false;

  constructor (
    private productoService: ProductoService,
    private clienteService: ClienteService,
    private ventaService: VentaService,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
    this.clienteService.lista().subscribe(data => {
      this.clientes = data;
      this.cdr.markForCheck();
    });
  }

  cargarProductos(): void {
    this.productoService.lista().subscribe({
      next: (data) => {
        this.productos = data;
        this.productosFiltrados = data;
        this.cdr.markForCheck();
      },
      error: () => {
        Swal.fire('Error', 'No se pudo cargar el catálogo de productos', 'error');
      }
    });
  }

  filtrarProductos(): void {
    const term = this.terminoBusqueda.toLowerCase().trim();
    this.productosFiltrados = this.productos.filter(p =>
      p.nombre.toLowerCase().includes(term) ||
      p.categoria?.nombre?.toLowerCase().includes(term)
    );
    this.cdr.markForCheck();
  }

  agregarAlCarrito(producto: Producto): void {
    if (producto.stock <= 0) return;

    const itemExistente = this.carrito.find(item => item.producto.id === producto.id);

    if (itemExistente) {
      if (itemExistente.cantidad < producto.stock) {
        itemExistente.cantidad++;
        itemExistente.subtotal = itemExistente.cantidad * Number(producto.precio);
      } else {
        Swal.fire('Stock límite', `Solo hay ${producto.stock} unidades disponibles de ${producto.nombre}`, 'warning');
      }
    } else {
      this.carrito.push({
        producto,
        cantidad: 1,
        subtotal: Number(producto.precio)
      });
    }
    this.cdr.markForCheck();
  }

  cambiarCantidad(index: number, delta: number): void {
    const item = this.carrito[index];
    const nuevaCantidad = item.cantidad + delta;

    if (nuevaCantidad <= 0) {
      this.eliminarDelCarrito(index);
      return;
    }

    if (nuevaCantidad > item.producto.stock) {
      Swal.fire('Stock límite', `Stock máximo disponible: ${item.producto.stock}`, 'warning');
      return;
    }

    item.cantidad = nuevaCantidad;
    item.subtotal = item.cantidad * Number(item.producto.precio);
    this.cdr.markForCheck();
  }

  eliminarDelCarrito(index: number): void {
    this.carrito.splice(index, 1);
    this.cdr.markForCheck();
  }

  get totalVenta(): number {
    return this.carrito.reduce((acc, item) => acc + item.subtotal, 0);
  }

  procesarVenta(): void {
    if (this.carrito.length === 0 || this.procesando) return;

    if (this.tipoPago === 'CREDITO' && !this.clienteId) {
      Swal.fire('Cliente requerido', 'Selecciona un cliente para registrar la venta a crédito', 'warning');
      return;
    }

    this.procesando = true;
    const dto: CreateVentaDto = {
      tipoPago: this.tipoPago,
      ...(this.clienteId ? { clienteId: Number(this.clienteId) } : {}),
      detalles: this.carrito.map(item => ({
        productoId: Number(item.producto.id),
        cantidad: Number(item.cantidad)
      }))
    };

    this.ventaService.crearVenta(dto).subscribe({
      next: (ventaCreada) => {
        this.procesando = false;
        this.carrito = [];
        this.tipoPago = 'CONTADO';
        this.clienteId = null;
        this.cdr.markForCheck();

        Swal.fire({
          title: ventaCreada.tipoPago === 'CREDITO' ? '¡Venta a Crédito Registrada!' : '¡Venta Registrada!',
          html: `Folio: <strong>${ventaCreada.folio}</strong><br>Total: <strong>$${ventaCreada.total}</strong><br>Estatus: <strong>${ventaCreada.estatus}</strong>`,
          icon: 'success'
        }).then(() => {
          this.router.navigate(['/ventas']);
        });
      },
      error: (err) => {
        this.procesando = false;
        this.cdr.markForCheck();
        const mensaje = Array.isArray(err.error?.message) ? err.error.message[0] : err.error?.message;
        Swal.fire('Error al procesar', mensaje || 'No se pudo completar la venta', 'error');
      }
    });
  }
}
