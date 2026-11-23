export class Producto {
    id?: number;
    nombre: string;
    precio: number;
    stock: number;
    categoriaId: number;
    categoria?: any;

    constructor(nombre: string, precio: number, stock: number, categoriaId: number) {
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
        this.categoriaId = categoriaId;
    }
}