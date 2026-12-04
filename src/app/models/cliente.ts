export interface Cliente {
    id: number;
    nombre: string;
    telefono?: string;
    email?: string;
    activo: boolean;
}

export interface CreateClienteDto {
    nombre: string;
    telefono?: string;
    email?: string;
}