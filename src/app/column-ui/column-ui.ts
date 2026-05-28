import { Component, Input } from '@angular/core';
import { IColumn } from '../models/column.model';
import { State } from '../services/state';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Column } from "../column/column";
import { Observable } from 'rxjs';
import { IProject } from '../models/project.model';

@Component({
  selector: 'app-column-ui',
  imports: [CommonModule, FormsModule, Column],
  templateUrl: './column-ui.html',
  styleUrl: './column-ui.css',
})

export class ColumnUi {
  selectedProject$?: Observable<IProject | null>;

  constructor(private stateSvc: State) {
    this.selectedProject$ = this.stateSvc.selected$;
  }

  addColumn(columnName: string) {
    this.stateSvc.addColumn(columnName);
  }
}
