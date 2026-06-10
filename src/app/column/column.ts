import { Component, Input } from '@angular/core';
import { State } from '../services/state';
import { IColumn } from '../models/column.model';
import { Task } from "../task/task";
import { FormsModule } from '@angular/forms';
import { ITask } from '../models/task.model';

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
    $event?.preventDefault();
    const data = $event.dataTransfer?.getData('task');
    if (!data) return;

    const task = JSON.parse(data).task;
    this.stateSvc.moveTask(task, this.column.name);
  }

  dragOverHandler($event: DragEvent) {
    console.log("dragover en:",$event.target)
    $event.preventDefault();
  }

  addTask(taskName: string) {
    const newTask: ITask = {
      id: crypto.randomUUID(),
      name: taskName,
      columnName: this.column.name,
      isCompleted: false,
      color: 'var(--form-bg)',

      dueTime: undefined,
      dueDate: undefined,
      assignee: undefined,
      status: undefined,
      priority: undefined,

      showCreationDate: true,
      showDueDate: true,
      showDueTime: true,
      showAssignee: true,
      showStatus: true,
      showPriority: true
    }
    this.stateSvc.addTask(this.column.name, newTask);
  }

  removeColumn() {
    this.stateSvc.removeColumn(this.column);
  }
}
