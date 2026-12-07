import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DashboardResumen } from '../models/dashboard';
import { environment } from '../constants/api.constants';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private apiUrl = environment.apiURL;

  constructor(private http: HttpClient) {}

  getResumen(): Observable<DashboardResumen> {
    return this.http.get<DashboardResumen>(`${this.apiUrl}/dashboard/resumen`);
  }
}
