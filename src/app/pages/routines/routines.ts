import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RoutineService } from '../../services/routine.service';
import { RoutineResponse } from '../../models/routine';
import { TranslocoPipe } from '@jsverse/transloco';
import { RoutineEditor } from '../../components/routine-editor/routine-editor';

@Component({
  imports: [TranslocoPipe, RoutineEditor],
  selector: 'app-routines',
  styleUrl: './routines.scss',
  templateUrl: './routines.html',
})
export class Routines implements OnInit {
  private readonly _routineService = inject(RoutineService);

  routines = signal<RoutineResponse[]>([]);
  selectedId = signal<number | null>(null);
  creating = signal(false);

  selected = computed(() => this.routines().find((routine) => routine.id === this.selectedId()) ?? null);

  ngOnInit() {
    this.loadRoutines();
  }

  loadRoutines() {
    this._routineService.findAll().subscribe((page) => {
      this.routines.set(page.content);
    });
  }

  select(id: number) {
    this.creating.set(false);
    this.selectedId.set(id);
  }

  startCreate() {
    this.selectedId.set(null);
    this.creating.set(true);
  }

  handleSaved() {
    this.creating.set(false);
    this.selectedId.set(null);
    this.loadRoutines();
  }
}
