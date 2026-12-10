import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Producto } from '../../../models/producto';

@Component({
  selector: 'app-tabla-productos',
  standalone: true,
  imports: [ CommonModule, RouterModule ],
  templateUrl: './tabla-productos.html',
  styleUrl: './tabla-productos.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TablaProductos {
  productos = input.required<Producto[]>();
  esAdmin = input<boolean>(false);

  eliminarProducto = output<number>();

  onEliminar(id?: number): void {
    if (id !== undefined) {
      this.eliminarProducto.emit(id);
    }
  }
}
