import { Component, input, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  imports: [TranslocoPipe],
  selector: 'app-pagination',
  templateUrl: './pagination.html',
})
export class Pagination {
  pageNumber = input.required<number>();
  totalPages = input.required<number>();

  pageChanged = output<number>();
}
