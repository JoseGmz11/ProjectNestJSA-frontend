import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProductoService } from '../services/producto.service';
import { ToastrService } from 'ngx-toastr';
import { Producto } from '../models/producto';
import { FormsModule } from '@angular/forms';
import { CategoriaService } from '../services/categoria';
import { Categoria } from '../models/categoria';

@Component({
  selector: 'app-editar-producto',
  imports: [ RouterModule, FormsModule ],
  templateUrl: './editar-producto.html',
  styleUrl: './editar-producto.css',
})
export class EditarProducto implements OnInit{

  producto?: Producto;
  categorias: Categoria[] = [];
  stock: number = 0;
  categoriaId: number = null!;

  constructor(
    private productoService: ProductoService,
    private activatedRoute: ActivatedRoute,
    private toastr: ToastrService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private categoriaService: CategoriaService,
  ) {}
  
  ngOnInit(): void {
    const id = this.activatedRoute.snapshot.params['id'];
    this.categoriaService.lista().subscribe(data => {
      this.categorias = data;
      this.cdr.detectChanges();
    });

    this.productoService.detail(id).subscribe(
      data => {
        this.producto = data;
        this.categoriaId = data.categoria?.id ?? null;
        this.cdr.detectChanges();
      },
      err => {
        this.toastr.error(err.error.message, 'Fail', {
          timeOut: 3000,
          positionClass: 'toast-top-center',
        });
        this.volver();
      }
    );
  }

  onUpdate(): void {
    const id = this.activatedRoute.snapshot.params['id'];

    const productoActualizado = {
      nombre: this.producto!.nombre,
      precio: Number(this.producto!.precio),
      stock: Number(this.producto!.stock),
      categoriaId: Number(this.categoriaId),
    }

    this.productoService.update(id, productoActualizado as any).subscribe(
      data => {
        this.toastr.success(data.message, 'OK', {
          timeOut: 3000,
          positionClass: 'toast-top-center',
        });
        setTimeout(() => {
          this.router.navigate(['/']);
        }, 50);
      },
      err => {
        this.toastr.error(err.error.message, 'Fail', {
          timeOut: 3000,
          positionClass: 'toast-top-center',
        });
      }
    );
  }

  volver(): void {
    this.router.navigate(['/']);
  }
}
