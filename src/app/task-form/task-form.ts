import { Component } from '@angular/core';
import { Priority, Status } from '../enums';
import { FormsModule } from '@angular/forms';
import { ITask } from '../models/task.model';
import { CommonModule } from '@angular/common';
import { State } from '../services/state';

@Component({
  selector: 'app-task-form',
  imports: [FormsModule, CommonModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {
  statusList: string[] = Object.values(Status).filter(s => typeof s === 'string');  // Lista con los posibles valores del estado de la tarea
  priorityList: string[] = Object.values(Priority).filter(p => typeof p === 'string');  // Lista con los posibles valores de la prioridad de la tarea

  newTask: ITask = this.getNewTask();
  defaultColumnName: string = 'Task Inbox'; // Variable con el nombre de la columna incluída en cada proyecto por defecto

  showingForm: boolean = true;

  constructor(private stateSvc: State) {

  }

  getNewTask(): ITask {
    return {
      id: crypto.randomUUID(),
      name: '',
      columnName: this.defaultColumnName,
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
    };
  }

  addTask() {
    this.stateSvc.addTask(this.defaultColumnName, this.newTask);
    this.newTask = this.getNewTask();
  }

  /**
 * 
 * @returns String con la fecha del día actual
 * 
 * Método para conseguir la fehca del día actual
 */
  getToday(): string {
    const today = new Date().toISOString().split('T')[0];
    return today;
  }
}


