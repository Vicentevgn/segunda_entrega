import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { env } from '../../environment/enviorenment';
import { Filme } from '../models/filme';

interface ResponseDTO<T> {
  message: string;
  data: T;
}

@Injectable({
  providedIn: 'root',
})
export class FilmeService {
  private readonly API_URL = `${env.apiUrl}/api/filmes`;

  constructor(private httpClient: HttpClient) {}

  getFilmes(): Observable<Filme[]> {
    return this.httpClient.get<ResponseDTO<Filme[]>>(this.API_URL).pipe(
      map(response => response.data)
    );
  }

  create(filme: Filme): Observable<Filme> {
    return this.httpClient.post<ResponseDTO<Filme>>(this.API_URL, filme).pipe(
      map(response => response.data)
    );
  }

  update(filme: Filme): Observable<Filme> {
    return this.httpClient.put<ResponseDTO<Filme>>(`${this.API_URL}/${filme.id}`, filme).pipe(
      map(response => response.data)
    );
  }

  delete(id: number): Observable<void> {
    return this.httpClient.delete<ResponseDTO<any>>(`${this.API_URL}/${id}`).pipe(
      map(() => undefined)
    );
  }
}
