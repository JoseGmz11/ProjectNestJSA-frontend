import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cliente, CreateClienteDto } from '../models/cliente';
import { environment } from '../constants/api.constants';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {
  private clienteURL = `${environment.apiURL}/cliente`;

  constructor (private http: HttpClient) {}

  lista(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.clienteURL);
  }

  crear(dto: CreateClienteDto): Observable<Cliente> {
    return this.http.post<Cliente>(this.clienteURL, dto);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.clienteURL}/${id}`);
  }
}
