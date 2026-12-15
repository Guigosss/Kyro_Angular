import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ExerciseDto } from '../models/exercise-dto';
import { PageDto } from '../models/pageable';
import { environment } from '../../environments/environments';

@Injectable({ providedIn: 'root' })
export class ExerciseService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/exercise`;

  findAll(): Observable<PageDto<ExerciseDto>> {
    return this.http.get<PageDto<ExerciseDto>>(`${this.apiUrl}?size=100`);
  }
}
