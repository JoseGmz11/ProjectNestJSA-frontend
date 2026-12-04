import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Abono, CreateAbonoDto, Venta } from '../models/venta';
import { environment } from '../constants/api.constants';

@Injectable({
  providedIn: 'root',
})
export class AbonoService {
  private abonoURL = `${environment.apiURL}/abono`;

  constructor(private http: HttpClient) {}

  registrarAbono(dto: CreateAbonoDto): Observable<{ abono: Abono; venta: Venta }> {
    return this.http.post<{ abono: Abono; venta: Venta }>(this.abonoURL, dto);
  }
}
