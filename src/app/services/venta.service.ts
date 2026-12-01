import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreateVentaDto, Venta } from '../models/venta';
import { environment } from '../constants/api.constants';

@Injectable({
  providedIn: 'root',
})
export class VentaService {
  ventaURL = environment.ventaURL;

  constructor(private http: HttpClient) {}

  crearVenta(dto: CreateVentaDto): Observable<Venta> {
    return this.http.post<Venta>(this.ventaURL, dto);
  }

  lista(): Observable<Venta[]> {
    return this.http.get<Venta[]>(this.ventaURL);
  }

  detalle(id: number): Observable<Venta> {
    return this.http.get<Venta>(`${this.ventaURL}/${id}`);
  }
}
