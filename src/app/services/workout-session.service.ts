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

  create(request: WorkoutSessionRequest): Observable<void> {
    return this.http.post<void>(this.apiUrl, request);
  }
}
