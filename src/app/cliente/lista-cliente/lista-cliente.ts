import { Component, OnInit, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClienteService } from '../../services/cliente.service';
import { Auth } from '../../services/auth';
import { Cliente, CreateClienteDto } from '../../models/cliente';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-lista-cliente',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lista-cliente.html',
  styleUrl: './lista-cliente.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListaCliente implements OnInit {
  clientes: Cliente[] = [];
  nuevoCliente: CreateClienteDto = { nombre: '', telefono: '', email: '' };
  guardando = false;

  constructor(
    public authService: Auth,
    private clienteService: ClienteService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarClientes();
  }

  cargarClientes(): void {
    this.clienteService.lista().subscribe({
      next: (data) => {
        this.clientes = data;
        this.cdr.markForCheck();
      },
      error: () => Swal.fire('Error', 'No se pudieron cargar los clientes', 'error')
    });
  }

  guardarCliente(): void {
    if (!this.nuevoCliente.nombre.trim() || this.guardando) return;
    this.guardando = true;

    // Limpiamos campos opcionales vacíos para cumplir con @IsOptional() y @IsEmail()
    const payload: CreateClienteDto = {
      nombre: this.nuevoCliente.nombre.trim(),
      ...(this.nuevoCliente.telefono?.trim() ? { telefono: this.nuevoCliente.telefono.trim() } : {}),
      ...(this.nuevoCliente.email?.trim() ? { email: this.nuevoCliente.email.trim() } : {}),
    };

    this.clienteService.crear(payload).subscribe({
      next: () => {
        this.guardando = false;
        this.nuevoCliente = { nombre: '', telefono: '', email: '' };
        this.cargarClientes();
        Swal.fire({ title: 'Registrado', text: 'Cliente agregado correctamente', icon: 'success', timer: 1800, showConfirmButton: false });
      },
      error: (err) => {
        this.guardando = false;
        this.cdr.markForCheck();
        const msg = Array.isArray(err.error?.message) ? err.error.message[0] : err.error?.message;
        Swal.fire('Error', msg || 'No se pudo registrar el cliente', 'error');
      }
    });
  }

  eliminar(id: number): void {
    Swal.fire({
      title: '¿Dar de baja cliente?',
      text: 'El cliente dejará de aparecer para nuevas ventas, pero se conservará su historial.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, dar de baja',
      cancelButtonText: 'Cancelar'
    }).then((res) => {
      if (res.isConfirmed) {
        this.clienteService.eliminar(id).subscribe({
          next: () => {
            this.cargarClientes();
            Swal.fire('Listo', 'Cliente dado de baja', 'success');
          },
          error: () => Swal.fire('Error', 'No se pudo eliminar el cliente', 'error')
        });
      }
    });
  }
}
