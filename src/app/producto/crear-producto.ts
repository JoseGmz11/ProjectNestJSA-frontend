import { Component, OnInit } from '@angular/core';
import { ProductoService } from '../services/producto.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { Producto } from '../models/producto';
import { FormsModule } from '@angular/forms';
import { CategoriaService } from '../services/categoria';
import { Categoria } from '../models/categoria';

@Component({
  selector: 'app-crear-producto',
  imports: [FormsModule],
  templateUrl: './crear-producto.html',
  styleUrl: './crear-producto.css',
})
export class CrearProducto implements OnInit {
  nombre = '';
  precio: number = null!;
  categorias: Categoria[] = [];
  stock: number = 0;
  categoriaId: number = null!;

  constructor(
    private productoService: ProductoService,
    private toastr: ToastrService,
    private router: Router,
    private categoriaService: CategoriaService,
  ) {}

  ngOnInit(): void {
    this.categoriaService.lista().subscribe(data => this.categorias = data);
  }

  onCreate(): void {
    const producto = new Producto(
      this.nombre, 
      Number(this.precio), 
      Number(this.stock), 
      Number(this.categoriaId)
    );

    this.productoService.save(producto).subscribe({
      next: (data) => {
        // Deferimos la navegación y el toast fuera del ciclo actual de detección de cambios
        setTimeout(() => {
          this.router.navigate(['/']).then(() => {
            this.toastr.success(data.message, 'OK', {
              timeOut: 3000,
              positionClass: 'toast-top-center',
            });
          });
        }, 0);
      },
      error: (err) => {
        const mensaje = Array.isArray(err.error?.message)
          ? err.error.message[0]
          : err.error?.message;

        setTimeout(() => {
          this.toastr.error(mensaje || 'Error al crear producto', 'Fail', {
            timeOut: 3000,
            positionClass: 'toast-top-center',
          });
        }, 0);
      }
    });
  }

  volver(): void {
    this.router.navigate(['/']);
  }
}
