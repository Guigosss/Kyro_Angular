import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { WorkoutSessionRequest, WorkoutSessionResponse } from '../models/workout-session';
import { Page } from '../models/pageable';
import { environment } from '../../environments/environments';

@Injectable({ providedIn: 'root' })
export class WorkoutSessionService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/session`;

  findAll(): Observable<Page<WorkoutSessionResponse>> {
    return this.http.get<Page<WorkoutSessionResponse>>(`${this.apiUrl}?size=1000`);
  }

  findById(id: number): Observable<WorkoutSessionResponse> {
    return this.http.get<WorkoutSessionResponse>(`${this.apiUrl}/${id}`);
  }

  create(request: WorkoutSessionRequest): Observable<void> {
    return this.http.post<void>(this.apiUrl, request);
  }

  update(id: number, request: WorkoutSessionRequest): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, request);
  }
}
