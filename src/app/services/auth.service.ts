import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { LoginRequestDto } from '../models/login-request-dto';
import { UserTokenResponseDto } from '../models/user-token-response-dto';
import { environment } from '../../environments/environments';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);

  connectedUser = signal<UserTokenResponseDto | null>(null);

  constructor() {
    const saved = localStorage.getItem('connectedUser');
    if (saved) {
      this.connectedUser.set(JSON.parse(saved));
    }
  }

  login(request: LoginRequestDto): Observable<UserTokenResponseDto> {
    return this.http.post<UserTokenResponseDto>(`${environment.apiUrl}/login`, request).pipe(
      tap((response) => {
        this.connectedUser.set(response);
        localStorage.setItem('connectedUser', JSON.stringify(response));
      }),
    );
  }

  logout() {
    this.connectedUser.set(null);
    localStorage.removeItem('connectedUser');
  }
}
