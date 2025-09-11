import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class BaseService<T> {
  constructor(protected http: HttpClient, protected api: string) { }

  listar(endpoint: string): Observable<T[]> {
    return this.http.get<T[]>(`${this.api}/${endpoint}`);
  }

  buscarPorId(endpoint: string, id: number): Observable<T> {
    return this.http.get<T>(`${this.api}/${endpoint}/${id}`);
  }

  cadastrar(endpoint: string, item: T): Observable<T> {
    return this.http.post<T>(`${this.api}/${endpoint}`, item);
  }

  atualizar(endpoint: string, id: number, item: T): Observable<T> {
    return this.http.put<T>(`${this.api}/${endpoint}/${id}`, item);
  }

  deletar(endpoint: string, id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${endpoint}/${id}`);
  }

}
