import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { env } from '../../environment/enviorenment';
import { Ator } from '../models/filme';

interface ResponseDTO<T> {
  message: string;
  data: T;
}

@Injectable({
  providedIn: 'root',
})
export class AtorService {
  private readonly API_URL = `${env.apiUrl}/api/atores`;

  constructor(private httpClient: HttpClient) {}

  getAtores(): Observable<Ator[]> {
    return this.httpClient.get<ResponseDTO<Ator[]>>(this.API_URL).pipe(
      map(response => response.data)
    );
  }

  create(ator: Ator): Observable<Ator> {
    return this.httpClient.post<ResponseDTO<Ator>>(this.API_URL, ator).pipe(
      map(response => response.data)
    );
  }

  update(id: number, ator: Ator): Observable<Ator> {
    return this.httpClient.put<ResponseDTO<Ator>>(`${this.API_URL}/${id}`, ator).pipe(
      map(response => response.data)
    );
  }

  delete(id: number): Observable<void> {
    return this.httpClient.delete<ResponseDTO<any>>(`${this.API_URL}/${id}`).pipe(
      map(() => undefined)
    );
  }
}
