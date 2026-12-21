import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { LoginRequest, UserTokenResponse } from '../models/user';
import { environment } from '../../environments/environments';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  connectedUser = signal<UserTokenResponse | null>(null);

  constructor() {
    const saved = localStorage.getItem('connectedUser');
    if (saved) {
      this.connectedUser.set(JSON.parse(saved));
    }
  }

  login(request: LoginRequest): Observable<UserTokenResponse> {
    return this.http
      .post<UserTokenResponse>(`${environment.apiUrl}/login`, request)
      .pipe(tap((response) => this.saveUser(response)));
  }

  refresh(): Observable<UserTokenResponse> {
    const refreshToken = this.connectedUser()?.refreshToken;

    return this.http
      .post<UserTokenResponse>(`${environment.apiUrl}/refresh`, { refreshToken })
      .pipe(
        tap({
          next: (response) => this.saveUser(response),
          error: (error: HttpErrorResponse) => {
            if (error.status !== 0) {
              this.logout();
              this.router.navigate(['/login']);
            }
          },
        }),
      );
  }

  isTokenExpired(): boolean {
    const savedAt = Number(localStorage.getItem('tokenSavedAt'));
    return Date.now() - savedAt > 14 * 60 * 1000;
  }

  logout() {
    this.connectedUser.set(null);
    localStorage.removeItem('connectedUser');
    localStorage.removeItem('tokenSavedAt');
  }

  private saveUser(response: UserTokenResponse) {
    this.connectedUser.set(response);
    localStorage.setItem('connectedUser', JSON.stringify(response));
    localStorage.setItem('tokenSavedAt', String(Date.now()));
  }
}
