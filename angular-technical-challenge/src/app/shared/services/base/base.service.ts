import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export class BaseService<T> {
  constructor(protected http: HttpClient, protected api: string) {}

  listar(): Observable<T[]> {
    return this.http.get<T[]>(this.api);
  }

  buscarPorId(id: number): Observable<T> {
    return this.http.get<T>(`${this.api}/${id}`);
  }

  cadastrar(item: T): Observable<T> {
    return this.http.post<T>(this.api, item);
  }

  atualizar(id: number, item: T): Observable<T> {
    return this.http.put<T>(`${this.api}/${id}`, item);
  }

  deletar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }
}
