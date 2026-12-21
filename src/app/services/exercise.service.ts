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

  update(id: number, request: ExerciseRequest): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, request);
  }

  //- The API only disables the exercise, the old sessions keep it
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
