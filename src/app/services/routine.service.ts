import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environments';
import { Observable } from 'rxjs';
import { Page } from '../models/pageable';
import { RoutineRequest, RoutineResponse } from '../models/routine';

@Injectable({ providedIn: 'root' })
export class RoutineService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/routine`;

  findAll(): Observable<Page<RoutineResponse>> {
    return this.http.get<Page<RoutineResponse>>(`${this.apiUrl}?size=100`);
  }

  findById(id: number): Observable<RoutineResponse> {
    return this.http.get<RoutineResponse>(`${this.apiUrl}/${id}`);
  }

  create(request: RoutineRequest): Observable<void> {
    return this.http.post<void>(this.apiUrl, request);
  }

  update(id: number, request: RoutineRequest): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, request);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
