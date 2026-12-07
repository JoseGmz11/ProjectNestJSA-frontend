import { Producto } from './producto';

export interface DashboardResumen {
    kpis: {
        totalVentasMes: number;
        cantidadVentasMes: number;
        totalPorCobrar: number;
        alertasStock: number;
    };
    ventasPorDia: {
        dia: string;
        total: number;
    }[];
    topProductos: {
        nombre: string;
        unidadesVendidas: number;
        ingresosGenerados: number;
    }[];
    productosBajoStock: Producto[];
}