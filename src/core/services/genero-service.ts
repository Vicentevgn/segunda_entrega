import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { env } from '../../environment/enviorenment';
import { Genero } from '../models/filme';

interface ResponseDTO<T> {
  message: string;
  data: T;
}

@Injectable({
  providedIn: 'root',
})
export class GeneroService {
  private readonly API_URL = `${env.apiUrl}/api/generos`;

  constructor(private httpClient: HttpClient) {}

  getGeneros(): Observable<Genero[]> {
    return this.httpClient.get<ResponseDTO<Genero[]>>(this.API_URL).pipe(
      map(response => response.data)
    );
  }

  create(genero: Genero): Observable<Genero> {
    return this.httpClient.post<ResponseDTO<Genero>>(this.API_URL, genero).pipe(
      map(response => response.data)
    );
  }

  update(id: number, genero: Genero): Observable<Genero> {
    return this.httpClient.put<ResponseDTO<Genero>>(`${this.API_URL}/${id}`, genero).pipe(
      map(response => response.data)
    );
  }

  delete(id: number): Observable<void> {
    return this.httpClient.delete<ResponseDTO<any>>(`${this.API_URL}/${id}`).pipe(
      map(() => undefined)
    );
  }
}
