import { Component, Input } from '@angular/core';
import { State } from '../services/state';
import { IColumn } from '../models/column.model';
import { Task } from "../task/task";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-column',
  imports: [Task, FormsModule],
  templateUrl: './column.html',
  styleUrl: './column.css',
})

export class Column {
  @Input() column!: IColumn;
  defaultColumnName: string = 'Task Inbox';

  constructor(private stateSvc: State) {
  }

  dropHandler($event: DragEvent) {
    console.log("Tarea soltada en " + this.column.name);

    const data = $event.dataTransfer?.getData('task');
    if (!data) return;

    const task = JSON.parse(data).task;
     this.stateSvc.moveTask(task, this.column.name);
  }

  dragOverHandler($event: DragEvent) {
    $event.preventDefault();
    console.log("Tarea pasando por " + this.column.name);
  }

  addTask(taskName: string) {
    this.stateSvc.addTask(this.column.name,crypto.randomUUID(), taskName, false);
  }

  removeColumn() {
    this.stateSvc.removeColumn(this.column);
  }
}
