import { Component, OnInit, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { Producto } from '../models/producto';
import { ProductoService } from '../services/producto.service';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Auth } from '../services/auth';
import { CategoriaService } from '../services/categoria';
import { Categoria } from '../models/categoria';

import Swal from 'sweetalert2';

import { TablaProductos } from '../components/productos/tabla-productos/tabla-productos';

@Component({
  selector: 'app-lista-producto',
  standalone: true,
  imports: [RouterModule, FormsModule, TablaProductos],
  templateUrl: './lista-producto.html',
  styleUrl: './lista-producto.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListaProducto implements OnInit{
  productos: Producto[] = []
  categorias: Categoria[] = [];
  productosFiltrados: Producto[] = [];
  categoriaSeleccionada: number | string = 'todas';

  listaVacia: string | undefined = undefined;

  constructor(
    public authService: Auth,
    private productoService: ProductoService,
    private cdr: ChangeDetectorRef,
    private categoriaService: CategoriaService,
  ){  }

  ngOnInit(): void {
    this.cargarProductos();
    this.categoriaService.lista().subscribe(data => {
      this.categorias = data;
      this.cdr.markForCheck();
    });
  }

  cargarProductos(): void {
    this.productoService.lista().subscribe({
      next: (data) => {
        this.productos = data;
        this.productosFiltrados = data;
        this.listaVacia = this.productos.length === 0 ? 'No hay productos registrados' : undefined;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.listaVacia = err.error?.message || 'Error de conexión con el servidor';
        this.cdr.markForCheck();
      }
    });
  }

  filtrarPorCategoria(): void {
    if (this.categoriaSeleccionada === 'todas') {
      this.productosFiltrados = this.productos;
    } else {
      const idSeleccionado = Number(this.categoriaSeleccionada);
      this.productosFiltrados = this.productos.filter(
        prod => (prod.categoria?.id ?? prod.categoriaId) === idSeleccionado
      );
    }
    this.cdr.markForCheck();
  }

  borrar(id: number): void {
    Swal.fire({
      title: '¿Estás seguro?',
      text: 'No hay vuelta atrás',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sip',
      cancelButtonText: 'Nops'
    }).then((result) => {
      if (result.value) {
        this.productoService.delete(id).subscribe(res => {
          this.cargarProductos();
        });
        Swal.fire(
          'OK',
          'Producto eliminado',
          'success'
        );
      // For more information about handling dismissals please visit
      // https://sweetalert2.github.io/#handling-dismissals
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        Swal.fire(
          'Cancelado',
          'Producto a salvo',
          'error'
        );
      }
    });
  }
}
