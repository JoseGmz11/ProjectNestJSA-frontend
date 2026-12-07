import { Producto } from './producto';
import { Cliente } from './cliente';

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
    tipoPago: 'CONTADO' | 'CREDITO';
    clienteId?: number;
    detalles: DetalleVentaDto[];
}

export interface Abono {
    id: number;
    monto: number;
    metodoPago: 'EFECTIVO' | 'TRANSFERENCIA';
    referencia?: string;
    fecha: string;
    cajero: string;
}

export interface CreateAbonoDto {
    ventaId: number;
    monto: number;
    metodoPago: 'EFECTIVO' | 'TRANSFERENCIA';
    referencia?: string;
}

export interface DetalleVenta {
    id: number;
    cantidad: number;
    precioUnitario: number;
    subtotal: number;
    producto?: Producto | null;
}

export interface Venta {
    id: number;
    folio: string;
    fecha: string;
    total: number;
    saldoPendiente: number;
    tipoPago: 'CONTADO' | 'CREDITO';
    estatus: 'PAGADO' | 'PENDIENTE';
    cajero: string;
    cliente?: Cliente | null;
    detalles: DetalleVenta[];
    abonos?: Abono[];
}