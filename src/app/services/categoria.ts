import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../constants/api.constants'; 
import { Categoria } from '../models/categoria';

@Injectable({
  providedIn: 'root',
})
export class CategoriaService {
  private categoriaURL = environment.categoriaURL;

  constructor(private httpClient: HttpClient) { }

  lista(): Observable<Categoria[]> {
    return this.httpClient.get<Categoria[]>(this.categoriaURL);
  }
}
