import { Producto } from './producto';

export interface ItemCarrito {
    producto: Producto;
    cantidad: number;
    subtotal: number;
}

export interface DetalleVentaDto {
    productoId: number;
    cantidad: number;
}

export interface CreateVentaDto {
    detalles: DetalleVentaDto[];
}

export interface DetalleVenta {
    id: number;
    cantidad: number;
    precioUnitario: number;
    subtotal: number;
    producto: Producto;
}

export interface Venta {
    id: number;
    folio: string;
    fecha: string;
    total: number;
    cajero: string;
    detalles: DetalleVenta[];
}