import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ExerciseResponse, ExerciseRequest } from '../models/exercise';
import { Page } from '../models/pageable';
import { environment } from '../../environments/environments';

@Injectable({ providedIn: 'root' })
export class ExerciseService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/exercise`;

  findAll(): Observable<Page<ExerciseResponse>> {
    return this.http.get<Page<ExerciseResponse>>(`${this.apiUrl}?size=100`);
  }

  create(request: ExerciseRequest): Observable<void> {
    return this.http.post<void>(this.apiUrl, request);
  }
}
