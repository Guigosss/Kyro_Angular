import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { WorkoutSessionRequestDto } from '../models/workout-session-request-dto';
import { environment } from '../../environments/environments';

@Injectable({ providedIn: 'root' })
export class WorkoutSessionService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/session`;

  create(request: WorkoutSessionRequestDto): Observable<void> {
    return this.http.post<void>(this.apiUrl, request);
  }
}
