import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../../environments/environments";
import {catchError, map, Observable, of} from "rxjs";
import {Router} from "@angular/router";
import {User} from "../../interfaces/user.interface";
import {VerifyUserResponse} from "../../interfaces/credencial.interface";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = environment.urlApi;

  constructor(private http: HttpClient, private router: Router) {}

  login(): Observable<{ token: string }> {
    return this.http.get<{ token: string }>(`${this.apiUrl}/auth`);
  }

  verifyUser(email: string, password: string): Observable<VerifyUserResponse> {
    return this.http.get<User[]>(
      `${this.apiUrl}/users?email=${email}&password=${password}`
    ).pipe(
      map(users => {
        if (users && users.length > 0) {
          return { success: true, user: users[0] };
        } else {
          return { success: false, user: null };
        }
      }),
      catchError(error => {
        console.error('Erro ao verificar usuário:', error);
        return of({ success: false, user: null });
      })
    );
  }

  logout() {
    document.cookie = `token=; expires=${new Date(0).toUTCString()}; path=/`;

    this.router.navigate(['/auth']);
  }

  estaLogado() {
    const token = this.pegarToken();
    return !!token;
  }

  private pegarToken(): string | null {
    const match = document.cookie.match(new RegExp('(^| )token=([^;]+)'));
    return match ? match[2] : null;
  }
}
